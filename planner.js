/* Mi Entreno - evaluación, generador de plan y calculadora de discos */

const Planner = (function () {
  const EXP = { nunca: 0, poco: 1, regular: 2, mucho: 3 };
  const ULT = { mas12: 0, de3a12: 1, menos3: 2, ahora: 3 };

  /* Nivel 1 principiante, 2 intermedio, 3 avanzado. Orientativo. */
  function nivel(p) {
    if (p.molestias) return 1;
    const s = (EXP[p.exp] || 0) + (ULT[p.ultima] || 0);
    return s <= 2 ? 1 : s <= 4 ? 2 : 3;
  }
  const NIVEL_TXT = { 1: 'Principiante', 2: 'Intermedio', 3: 'Avanzado' };

  /* Cada rutina: nombre y lista de [grupo, cantidad] */
  const FULL_A = [['cuadriceps', 1], ['pecho', 1], ['dorsal', 1], ['hombros', 1], ['gluteos', 1], ['abdomen', 1], ['cardio', 1]];
  const FULL_B = [['isquios', 1], ['pecho', 1], ['dorsal', 1], ['triceps', 1], ['biceps', 1], ['oblicuos', 1], ['gemelos', 1]];
  const DIVISION = {
    1: [['Cuerpo completo', FULL_A]],
    2: [['Cuerpo completo A', FULL_A], ['Cuerpo completo B', FULL_B]],
    3: [
      ['Piernas y glúteos', [['cuadriceps', 2], ['isquios', 1], ['gluteos', 1], ['aductores', 1], ['gemelos', 1], ['cardio', 1]]],
      ['Pecho, hombros y tríceps', [['pecho', 2], ['hombros', 2], ['triceps', 1], ['abdomen', 1]]],
      ['Espalda, bíceps y core', [['dorsal', 2], ['trapecio', 1], ['biceps', 1], ['antebrazos', 1], ['lumbar', 1], ['oblicuos', 1]]]
    ],
    4: [
      ['Piernas', [['cuadriceps', 2], ['isquios', 1], ['gluteos', 1], ['aductores', 1], ['gemelos', 1]]],
      ['Pecho y tríceps', [['pecho', 3], ['triceps', 2], ['abdomen', 1]]],
      ['Espalda, bíceps y antebrazos', [['dorsal', 2], ['trapecio', 1], ['biceps', 1], ['antebrazos', 1], ['lumbar', 1]]],
      ['Hombros, core y cardio', [['hombros', 2], ['abdomen', 1], ['oblicuos', 1], ['cardio', 2]]]
    ],
    5: [
      ['Cuádriceps y gemelos', [['cuadriceps', 3], ['aductores', 1], ['gemelos', 1], ['abdomen', 1]]],
      ['Pecho y tríceps', [['pecho', 3], ['triceps', 2], ['oblicuos', 1]]],
      ['Espalda y bíceps', [['dorsal', 2], ['trapecio', 1], ['biceps', 2], ['antebrazos', 1], ['lumbar', 1]]],
      ['Hombros y core', [['hombros', 3], ['abdomen', 2], ['oblicuos', 1]]],
      ['Glúteos, isquios y cardio', [['gluteos', 2], ['isquios', 2], ['cardio', 2]]]
    ]
  };
  const LETRAS = 'ABCDE';

  function tiene(equipo, req) {
    return req.every(function (r) {
      if (r === 'alto') return equipo.indexOf('banco') >= 0 || equipo.indexOf('silla') >= 0;
      return equipo.indexOf(r) >= 0;
    });
  }
  function disponibles(equipo, nivelN) {
    return EJERCICIOS.filter(function (e) { return e.d <= nivelN && tiene(equipo, e.req); });
  }

  /* Generador pseudoaleatorio con semilla, para poder "variar" el plan */
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return function () {
      s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  function prescripcion(e, n) {
    if (e.r) return { series: n === 1 ? 2 : n === 2 ? 3 : 3, reps: e.r };
    const carga = e.req.some(function (r) { return r === 'manc' || r === 'barra' || r === 'kb' || r === 'tubo' || r === 'mini'; });
    let s, r;
    if (carga) { s = n === 1 ? 2 : n === 2 ? 3 : 4; r = n === 1 ? '12 a 15' : n === 2 ? '10 a 12' : '8 a 12'; }
    else { s = n === 1 ? 2 : 3; r = n === 1 ? '8 a 12' : n === 2 ? '10 a 15' : '12 a 20'; }
    if (e.u === 'lado') r += ' por lado';
    return { series: s, reps: r };
  }

  function cargable(e) {
    return e.req.some(function (r) { return r === 'manc' || r === 'barra' || r === 'kb'; });
  }

  function crearPlan(perfil, equipo, semilla) {
    const nv = nivel(perfil);
    const dias = Math.min(5, Math.max(1, perfil.dias | 0 || 3));
    const rand = rng(semilla || 1);
    const pool = disponibles(equipo, nv);
    const usados = {};
    const faltan = {};
    const rutinas = DIVISION[dias].map(function (def, idx) {
      const items = [];
      def[1].forEach(function (slot) {
        const g = slot[0];
        const cand = pool.filter(function (e) { return e.g === g; });
        if (!cand.length) { faltan[g] = true; return; }
        const rank = cand.map(function (e) {
          return { e: e, s: (usados[e.id] ? 100 : 0) + (nv - e.d) * 10 + rand() * 8 };
        }).sort(function (a, b) { return a.s - b.s; });
        for (let k = 0; k < slot[1] && k < rank.length; k++) {
          const e = rank[k].e;
          usados[e.id] = true;
          const p = prescripcion(e, nv);
          items.push({ exId: e.id, series: p.series, reps: p.reps, carga: 0, nota: '' });
        }
      });
      /* Si quedó muy corta por falta de implementos, completar con ejercicios de peso corporal */
      if (items.length < 4) {
        const ya = {}; items.forEach(function (i) { ya[i.exId] = 1; });
        const grupos = def[1].map(function (s) { return s[0]; }).concat(['abdomen', 'cuadriceps', 'cardio', 'gluteos']);
        for (let gi = 0; gi < grupos.length && items.length < 4; gi++) {
          const c = pool.filter(function (e) { return e.g === grupos[gi] && !ya[e.id]; });
          if (c.length) {
            const e = c[Math.floor(rand() * c.length)];
            ya[e.id] = 1;
            const p = prescripcion(e, nv);
            items.push({ exId: e.id, series: p.series, reps: p.reps, carga: 0, nota: '' });
          }
        }
      }
      return {
        id: 'r' + idx, letra: LETRAS[idx], nombre: def[0],
        grupos: Array.from(new Set(def[1].map(function (s) { return s[0]; }))),
        ejercicios: items
      };
    });
    return { rutinas: rutinas, nivel: nv, dias: dias, faltan: Object.keys(faltan) };
  }

  /* Alternativas para cambiar un ejercicio: mismo grupo, disponibles, que no estén ya en la rutina */
  function alternativas(exId, rutina, equipo, nivelN) {
    const base = EJERCICIOS.find(function (e) { return e.id === exId; });
    if (!base) return [];
    const ya = {}; rutina.ejercicios.forEach(function (i) { ya[i.exId] = 1; });
    return disponibles(equipo, nivelN).filter(function (e) { return e.g === base.g && !ya[e.id]; });
  }

  /* Calculadora de discos: cuántos discos poner por lado para una carga total.
     discos: { "3": 8, "2.5": 4, "1.25": 4 }; piezas: 2 mancuernas o 1 barra. */
  function discosPorLado(objetivo, base, discos, piezas) {
    const pesos = Object.keys(discos).map(Number).filter(function (w) { return w > 0 && discos[w] > 0; }).sort(function (a, b) { return b - a; });
    const lado = (objetivo - base) / 2;
    if (!(lado > 0) || !pesos.length) return null;
    const max = pesos.map(function (w) { return Math.floor(discos[w] / (2 * piezas)); });
    let mejor = null;
    (function buscar(i, resto, cuenta, suma) {
      if (i === pesos.length) {
        const dif = lado - suma;
        const n = cuenta.reduce(function (a, b) { return a + b; }, 0);
        if (!mejor || Math.abs(dif) < Math.abs(mejor.dif) - 1e-9 || (Math.abs(Math.abs(dif) - Math.abs(mejor.dif)) < 1e-9 && n < mejor.n)) {
          mejor = { dif: dif, n: n, cuenta: cuenta.slice(), suma: suma };
        }
        return;
      }
      for (let c = 0; c <= max[i]; c++) {
        const s = suma + c * pesos[i];
        if (s > lado + 3) break;
        cuenta[i] = c;
        buscar(i + 1, resto, cuenta, s);
      }
      cuenta[i] = 0;
    })(0, lado, [], 0);
    if (!mejor) return null;
    const lista = [];
    pesos.forEach(function (w, i) { if (mejor.cuenta[i] > 0) lista.push({ kg: w, n: mejor.cuenta[i] }); });
    return { lista: lista, total: base + 2 * mejor.suma, exacto: Math.abs(mejor.dif) < 1e-6 };
  }

  return { nivel, NIVEL_TXT, crearPlan, alternativas, disponibles, tiene, discosPorLado, cargable, prescripcion };
})();

if (typeof module !== 'undefined') module.exports = Planner;
