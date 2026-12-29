/* Mi Entreno - interfaz y lógica. Los datos se guardan en este dispositivo (localStorage). */
(function () {
  'use strict';
  const KEY = 'mi-entreno-v1';
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const AVISO = 'Esta app es orientativa y no reemplaza la evaluación de un profesional de salud o de ejercicio. Si sientes dolor, mareo o algo raro, detente y consulta.';

  /* ---------- utilidades ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kg = n => String(Math.round(n * 100) / 100).replace('.', ',');
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = s => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const lunes = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
  const ej = id => EJERCICIOS.find(e => e.id === id);
  const fmtT = s => { s = Math.max(0, s | 0); const m = Math.floor(s / 60); return m + ':' + pad(s % 60); };
  const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n >= 0 ? n : 0; };
  const ICON = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    rut: '<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
    prog: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    aju: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'
  };
  const svg = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>';

  /* ---------- estado ---------- */
  function vacio() {
    return { v: 1, perfil: null, equipo: [], discos: {}, mango: 0, barra: 0, nivel: 1, plan: null, semilla: 1, logs: [], metas: [], borrador: null, equipoCambiado: false };
  }
  let S = cargar();
  const UI = { tab: 'inicio', pila: [], mes: null, onb: { paso: 0, d: { dias: 3 }, err: '' }, desc: null, fin: null, selEj: '', errGuardar: false };

  function cargar() {
    try {
      const t = localStorage.getItem(KEY);
      if (t) { const o = JSON.parse(t); if (o && o.v === 1) return Object.assign(vacio(), o); }
    } catch (e) { /* sin acceso a almacenamiento */ }
    return vacio();
  }
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); UI.errGuardar = false; } catch (e) { UI.errGuardar = true; }
  }

  /* ---------- navegación ---------- */
  function ir(v) { UI.pila.push(v); render(); window.scrollTo(0, 0); }
  function atras() { UI.pila.pop(); render(); window.scrollTo(0, 0); }
  const vista = () => UI.pila[UI.pila.length - 1] || null;
  function rut(id) { return S.plan.rutinas.find(r => r.id === id); }

  /* ---------- cálculos ---------- */
  function semanasPorLogs() {
    const c = {}; S.logs.forEach(l => { const k = lunes(parse(l.fecha)); c[k] = (c[k] || 0) + 1; }); return c;
  }
  function racha() {
    const meta = S.perfil.dias, c = semanasPorLogs();
    let d = parse(lunes(new Date())), n = 0;
    if ((c[iso(d)] || 0) < meta) d.setDate(d.getDate() - 7);
    while ((c[iso(d)] || 0) >= meta) { n++; d.setDate(d.getDate() - 7); }
    return n;
  }
  function mejorRacha() {
    const meta = S.perfil.dias, c = semanasPorLogs();
    const ks = Object.keys(c).filter(k => c[k] >= meta).sort();
    let best = 0, cur = 0, prev = null;
    ks.forEach(k => {
      if (prev) { const d = parse(prev); d.setDate(d.getDate() + 7); cur = iso(d) === k ? cur + 1 : 1; } else cur = 1;
      best = Math.max(best, cur); prev = k;
    });
    return best;
  }
  function siguiente() {
    const ult = {}; S.logs.forEach(l => { if (!ult[l.rid] || l.fecha > ult[l.rid]) ult[l.rid] = l.fecha; });
    let best = null;
    S.plan.rutinas.forEach(r => { const f = ult[r.id] || '0000'; if (!best || f < best.f) best = { r: r, f: f }; });
    return best.r;
  }
  function logros() {
    const L = S.logs, c = semanasPorLogs(), meta = S.perfil.dias;
    const maxSem = Math.max(0, ...Object.keys(c).map(k => c[k]));
    const porEj = {};
    L.slice().sort((a, b) => a.fecha < b.fecha ? -1 : 1).forEach(l => l.ej.forEach(x => { if (x.carga > 0) (porEj[x.exId] = porEj[x.exId] || []).push(x.carga); }));
    const subidas = Object.keys(porEj).filter(k => porEj[k][porEj[k].length - 1] > porEj[k][0]).length;
    return [
      { t: 'Completar tu primera rutina', ok: L.length >= 1 },
      { t: 'Cumplir tu meta semanal (' + meta + (meta === 1 ? ' rutina' : ' rutinas') + ')', ok: maxSem >= meta },
      { t: 'Completar 10 rutinas', ok: L.length >= 10 },
      { t: 'Completar 25 rutinas', ok: L.length >= 25 },
      { t: 'Completar 50 rutinas', ok: L.length >= 50 },
      { t: 'Cumplir tu meta semanal 4 semanas seguidas', ok: mejorRacha() >= 4 },
      { t: 'Subir la carga en 3 ejercicios', ok: subidas >= 3 }
    ];
  }
  function crearPlan(sem) {
    const viejo = {};
    if (S.plan) S.plan.rutinas.forEach(r => r.ejercicios.forEach(i => { if (i.carga) viejo[i.exId] = i.carga; }));
    S.semilla = sem;
    S.plan = Planner.crearPlan(S.perfil, S.equipo, sem);
    S.nivel = S.plan.nivel;
    S.plan.rutinas.forEach(r => r.ejercicios.forEach(i => { if (viejo[i.exId]) i.carga = viejo[i.exId]; }));
    S.equipoCambiado = false;
  }
  function parseDiscos(t) {
    const o = {}, re = /(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+)/gi; let m;
    while ((m = re.exec(t))) { const w = num(m[1]); if (w > 0) o[w] = (o[w] || 0) + parseInt(m[2], 10); }
    return o;
  }
  const discosTxt = () => Object.keys(S.discos).map(Number).sort((a, b) => b - a).map(w => kg(w) + 'x' + S.discos[w]).join(', ');

  /* ---------- referencias a ejercicios en la rutina o el entrenamiento ---------- */
  function refItem(v) {
    if (v.entreno && S.borrador) return S.borrador.ej[v.idx];
    const r = rut(v.rid); return r ? r.ejercicios[v.idx] : null;
  }
  function aplicar(v, fn) {
    const r = rut(v.rid);
    if (r && r.ejercicios[v.idx]) fn(r.ejercicios[v.idx]);
    if (v.entreno && S.borrador && S.borrador.ej[v.idx]) fn(S.borrador.ej[v.idx]);
  }

  /* ---------- vistas ---------- */
  function chipsGrupos(gs) { return gs.map(g => '<span class="chip">' + h(GRUPOS[g]) + '</span>').join(''); }
  function aviso() { return '<p class="mut sm">' + h(AVISO) + '</p>'; }

  function vistaOnb() {
    const o = UI.onb, d = o.d, p = o.paso;
    const opt = (k, v, t) => '<button data-a="onb-set" data-k="' + k + '" data-v="' + v + '" class="' + (d[k] === v ? 'on' : '') + '" aria-pressed="' + (d[k] === v) + '">' + t + '</button>';
    let c = '';
    if (p === 0) {
      c = '<h1>Mi Entreno</h1><p>Rutinas de ejercicio hechas según los implementos que tienes y tu nivel. Tus datos se guardan en tu dispositivo.</p>' +
        '<div class="card warn"><b>Importante</b><p class="sm">' + h(AVISO) + ' Las rutinas son una guía general, no un plan médico.</p></div>' +
        '<button class="pri" data-a="onb-sig">Empezar</button>';
    } else if (p === 1) {
      c = '<h1>Tu evaluación inicial</h1><p class="mut">Sirve para elegir un nivel de partida. Es orientativa.</p>' +
        '<label class="f" for="nombre">¿Cómo te llamas?</label><input type="text" id="nombre" data-c="onb-nombre" value="' + h(d.nombre || '') + '" autocomplete="given-name">' +
        '<label class="f">¿Cuánta experiencia tienes haciendo ejercicio?</label><div class="opts">' +
        opt('exp', 'nunca', 'Ninguna') + opt('exp', 'poco', 'Poca') + opt('exp', 'regular', 'Regular') + opt('exp', 'mucho', 'Mucha') + '</div>' +
        '<label class="f">¿Cuándo fue la última vez que entrenaste con regularidad?</label><div class="opts">' +
        opt('ultima', 'mas12', 'Hace más de un año') + opt('ultima', 'de3a12', 'Hace 3 a 12 meses') + opt('ultima', 'menos3', 'Hace menos de 3 meses') + opt('ultima', 'ahora', 'Entreno ahora') + '</div>' +
        '<label class="f">¿Tienes dolor, lesiones o una condición de salud que afecte el ejercicio?</label><div class="opts">' +
        opt('molestias', 'si', 'Sí') + opt('molestias', 'no', 'No') + '</div>' +
        (d.molestias === 'si' ? '<p class="sm" style="color:var(--warn)">Empezarás en nivel principiante. Consulta a un profesional de salud antes de entrenar.</p>' : '') +
        '<label class="f">¿Cuál es tu objetivo principal?</label><div class="opts">' +
        opt('objetivo', 'fuerza', 'Ganar fuerza') + opt('objetivo', 'tono', 'Tonificar') + opt('objetivo', 'salud', 'Salud y energía') + opt('objetivo', 'peso', 'Bajar de peso') + '</div>' +
        '<p class="err">' + h(o.err) + '</p>' +
        '<button class="pri" data-a="onb-sig">Siguiente</button><button class="sec" data-a="onb-ant">Atrás</button>';
    } else if (p === 2) {
      c = '<h1>Tus implementos</h1><p class="mut">Marca lo que tienes. Si no tienes nada, las rutinas usan tu peso corporal.</p>' + vistaEquipo() +
        '<button class="pri" data-a="onb-sig">Siguiente</button><button class="sec" data-a="onb-ant">Atrás</button>';
    } else {
      const prev = Planner.crearPlan({ exp: d.exp, ultima: d.ultima, molestias: d.molestias === 'si', dias: d.dias }, S.equipo, 1);
      c = '<h1>¿Cuántos días a la semana?</h1><p class="mut">Máximo 5. Necesitas días de descanso para recuperarte; entrenar sin descansar puede perjudicar.</p>' +
        '<div class="dias">' + [1, 2, 3, 4, 5].map(n => '<button data-a="onb-dias" data-n="' + n + '" class="' + (d.dias === n ? 'on' : '') + '" aria-pressed="' + (d.dias === n) + '">' + n + '</button>').join('') + '</div>' +
        '<div class="card"><b>Nivel de partida: ' + Planner.NIVEL_TXT[prev.nivel] + '</b><p class="sm mut">Se ajusta con tu evaluación. Puedes cambiarlo en Ajustes.</p>' +
        prev.rutinas.map(r => '<p class="sm"><b>' + r.letra + ' · ' + h(r.nombre) + '</b></p>').join('') + '</div>' + aviso() +
        '<button class="pri" data-a="onb-fin">Crear mi plan</button><button class="sec" data-a="onb-ant">Atrás</button>';
    }
    return c;
  }

  function vistaEquipo() {
    const tiles = EQUIPO.map(q => {
      const on = S.equipo.indexOf(q.id) >= 0;
      return '<button class="tile ' + (on ? 'on' : '') + '" data-a="eq" data-id="' + q.id + '" aria-pressed="' + on + '">' + (on ? '&#10003; ' : '+ ') + h(q.n) + '</button>';
    }).join('');
    const pesas = S.equipo.indexOf('manc') >= 0 || S.equipo.indexOf('barra') >= 0;
    const disc = pesas ? '<div class="card"><b>Mis discos y mangos</b><p class="sm mut">Opcional. Con esto la app te dice qué discos poner para la carga de cada ejercicio.</p>' +
      '<label class="f" for="discos">Discos: peso x cantidad (ej. 3x8, 2,5x4, 1,25x4)</label><input type="text" id="discos" data-c="discos" value="' + h(discosTxt()) + '">' +
      '<label class="f" for="mango">Peso de cada mango de mancuerna (kg)</label><input type="number" id="mango" data-c="mango" step="0.1" min="0" inputmode="decimal" value="' + (S.mango || '') + '">' +
      '<label class="f" for="barra">Peso de la barra (kg)</label><input type="number" id="barra" data-c="barra" step="0.1" min="0" inputmode="decimal" value="' + (S.barra || '') + '"></div>' : '';
    return '<div class="grid">' + tiles + '</div><p class="sm mut">Banco o step: sirve para press en banco y hip thrust. Silla firme o escalón: sirve para subidas, fondos y flexiones inclinadas.</p>' + disc;
  }

  function nav() {
    const b = (k, t, ic) => '<button data-a="tab" data-t="' + k + '" class="' + (UI.tab === k ? 'on' : '') + '" ' + (UI.tab === k ? 'aria-current="page"' : '') + '>' + svg(ic) + t + '</button>';
    return '<nav class="nav"><div>' + b('inicio', 'Inicio', 'home') + b('rutinas', 'Rutinas', 'rut') + b('progreso', 'Progreso', 'prog') + b('ajustes', 'Ajustes', 'aju') + '</div></nav>';
  }

  function vistaInicio() {
    const hoy = iso(new Date()), lu = parse(lunes(new Date()));
    const fechas = S.logs.map(l => l.fecha);
    let sem = '<div class="week">';
    for (let i = 0; i < 7; i++) {
      const d = new Date(lu.getFullYear(), lu.getMonth(), lu.getDate() + i), f = iso(d);
      const hecho = fechas.indexOf(f) >= 0;
      sem += '<div>' + DIAS[i] + '<i class="' + (hecho ? 'd' : f === hoy ? 'h' : '') + '">' + (hecho ? '&#10003;' : d.getDate()) + '</i></div>';
    }
    sem += '</div>';
    const cw = semanasPorLogs()[lunes(new Date())] || 0;
    let hoyCard;
    if (S.borrador) {
      const r = rut(S.borrador.rid);
      hoyCard = '<div class="card"><p class="mut sm">Rutina en curso</p><h3>' + h(r.letra + ' · ' + r.nombre) + '</h3><button class="pri" data-a="continuar">Continuar</button><button class="sec danger" data-a="descartar">Descartar</button></div>';
    } else {
      const r = siguiente();
      hoyCard = '<div class="card"><p class="mut sm">Te toca</p><h3>' + h(r.letra + ' · ' + r.nombre) + '</h3><p class="sm mut">' + r.ejercicios.length + ' ejercicios · unos ' + (r.ejercicios.length * 5) + ' min</p>' +
        '<button class="pri" data-a="abrir-rutina" data-id="' + r.id + '">Ver rutina</button></div>';
    }
    return '<h1>Hola, ' + h(S.perfil.nombre || 'bienvenida') + '</h1><p class="mut">' + h(Planner.NIVEL_TXT[S.nivel]) + ' · ' + S.perfil.dias + (S.perfil.dias === 1 ? ' día' : ' días') + ' por semana</p>' + sem + hoyCard +
      '<div class="stats"><div class="stat"><b>' + cw + ' de ' + S.perfil.dias + '</b><span class="mut sm">rutinas esta semana</span></div><div class="stat"><b>' + racha() + '</b><span class="mut sm">semanas seguidas</span></div></div>' +
      (UI.errGuardar ? '<p class="err">No se pudieron guardar tus datos en este navegador. Revisa que no esté en modo privado.</p>' : '') + aviso();
  }

  function vistaRutinas() {
    const falt = S.plan.faltan.length ? '<div class="card warn"><p class="sm">Sin implementos suficientes para: ' + h(S.plan.faltan.map(g => GRUPOS[g].toLowerCase()).join(', ')) + '. Marca tus implementos en Ajustes para sumar esos ejercicios.</p></div>' : '';
    return '<h1>Mi plan</h1><p class="mut">' + S.perfil.dias + (S.perfil.dias === 1 ? ' rutina' : ' rutinas') + ' por semana · ' + h(Planner.NIVEL_TXT[S.nivel]) + '</p>' + falt +
      S.plan.rutinas.map(r => '<button class="card tap" data-a="abrir-rutina" data-id="' + r.id + '"><div class="row"><span class="badge">' + r.letra + '</span><div class="grow"><h3>' + h(r.nombre) + '</h3><p class="sm mut">' + r.ejercicios.length + ' ejercicios</p></div></div><div style="margin-top:8px">' + chipsGrupos(r.grupos) + '</div></button>').join('') +
      '<button class="sec" data-a="variar">Variar ejercicios</button><p class="sm mut">Cambia los ejercicios por otros del mismo grupo muscular, manteniendo tus cargas.</p>';
  }

  function vistaRutina(v) {
    const r = rut(v.id);
    const gs = r.grupos.filter(g => ESTIRAR[g]);
    return '<div class="top"><button data-a="atras" aria-label="Volver">&larr;</button><div class="t">' + h(r.letra + ' · ' + r.nombre) + '</div><span style="min-width:44px"></span></div>' +
      '<div>' + chipsGrupos(r.grupos) + '</div>' +
      '<details><summary>Calentamiento (5 min)</summary><ul>' + CALENTAR.map(t => '<li>' + h(t) + '</li>').join('') + '</ul></details>' +
      r.ejercicios.map((i, idx) => { const e = ej(i.exId); if (!e) return ''; return '<button class="card tap ex" data-a="ej" data-rid="' + r.id + '" data-idx="' + idx + '"><b>' + h(e.n) + '</b><p class="sm mut" style="margin:2px 0 0">' + i.series + ' x ' + h(i.reps) + (i.carga ? ' · ' + kg(i.carga) + ' kg' : '') + '</p></button>'; }).join('') +
      '<details><summary>Al terminar: estiramientos</summary><p class="sm mut">Mantén cada uno 20 a 30 segundos, sin rebotar.</p><ul>' + gs.map(g => '<li>' + h(ESTIRAR[g]) + '</li>').join('') + '</ul></details>' +
      '<button class="pri" data-a="comenzar" data-id="' + r.id + '">Comenzar rutina</button>';
  }

  function vistaEj(v) {
    const it = refItem(v), e = it && ej(it.exId);
    if (!it || !e) { return '<button data-a="atras">Volver</button><p>No se encontró el ejercicio.</p>'; }
    const cargable = Planner.cargable(e);
    let discos = '';
    if (cargable && it.carga > 0 && e.req.indexOf('kb') < 0) {
      const barra = e.req.indexOf('barra') >= 0, base = barra ? S.barra : S.mango, piezas = barra ? 1 : (e.nm || 2);
      if (Object.keys(S.discos).length && base > 0) {
        const res = Planner.discosPorLado(it.carga, base, S.discos, piezas);
        if (res) {
          const txt = res.lista.length ? res.lista.map(x => x.n + ' x ' + kg(x.kg) + ' kg').join(' + ') : 'sin discos';
          discos = '<div class="card"><b>Armado de discos</b><p class="sm">Por lado, en cada ' + (barra ? 'barra' : 'mancuerna') + ': ' + h(txt) + '.</p><p class="sm mut">' + (res.exacto ? 'Carga total: ' : 'Lo más cercano con tus discos: ') + kg(res.total) + ' kg' + (barra ? '' : ' por mancuerna') + '.</p></div>';
        } else { discos = '<div class="card"><p class="sm mut">Con tus discos no se puede armar esa carga.</p></div>'; }
      } else { discos = '<p class="sm mut">Indica tus discos y mangos en Ajustes para ver cómo armar esta carga.</p>'; }
    }
    const hist = [];
    S.logs.slice().sort((a, b) => a.fecha < b.fecha ? -1 : 1).forEach(l => l.ej.forEach(x => { if (x.exId === e.id && x.carga > 0) hist.push(x.carga); }));
    const mx = Math.max(1, ...hist);
    const chart = hist.length > 1 ? '<h2>Evolución de tu carga</h2><div class="chart" role="img" aria-label="Cargas anteriores">' + hist.slice(-10).map(c => '<div style="height:' + Math.round(c / mx * 100) + '%"><small>' + kg(c) + '</small></div>').join('') + '</div>' : '';
    return '<div class="top"><button data-a="atras" aria-label="Volver">&larr;</button><div class="t">Ejercicio</div><span style="min-width:44px"></span></div>' +
      '<h1>' + h(e.n) + '</h1><div>' + chipsGrupos([e.g]) + '</div><p class="mut sm">Trabaja: ' + h(e.musc) + '</p>' +
      '<div class="grid"><div><label class="f" for="series">Series</label><input type="number" id="series" data-c="series" min="1" max="8" inputmode="numeric" value="' + it.series + '"></div>' +
      '<div><label class="f" for="reps">Repeticiones</label><input type="text" id="reps" data-c="reps" value="' + h(it.reps) + '"></div></div>' +
      (cargable ? '<label class="f" for="carga">Carga (kg)' + (e.nm === 2 ? ' por mancuerna' : '') + '</label><input type="number" id="carga" data-c="carga" min="0" step="0.25" inputmode="decimal" value="' + (it.carga || '') + '">' : '<p class="sm mut">Este ejercicio no lleva carga en kg.</p>') + discos +
      '<h2>Cómo hacerlo</h2><ol>' + e.pasos.map(p => '<li>' + h(p) + '</li>').join('') + '</ol>' +
      '<h2>Errores comunes</h2><ul>' + e.errores.map(p => '<li>' + h(p) + '</li>').join('') + '</ul>' + chart +
      '<label class="f" for="nota">Mis anotaciones</label><textarea id="nota" data-c="nota">' + h(it.nota || '') + '</textarea>' +
      '<button class="sec" data-a="cambiar">Cambiar por otro ejercicio</button>';
  }

  function vistaCambiar(v) {
    const r = rut(v.rid), it = r.ejercicios[v.idx], base = ej(it.exId);
    const alt = Planner.alternativas(it.exId, r, S.equipo, S.nivel);
    return '<div class="top"><button data-a="atras" aria-label="Volver">&larr;</button><div class="t">Cambiar ejercicio</div><span style="min-width:44px"></span></div>' +
      '<p class="mut">Actual: ' + h(base.n) + ' (' + h(GRUPOS[base.g]) + ')</p>' +
      (alt.length ? alt.map(e => '<button class="card tap" data-a="cambiar-ok" data-id="' + e.id + '"><b>' + h(e.n) + '</b><p class="sm mut" style="margin:2px 0 0">' + h(e.musc) + '</p></button>').join('') : '<p>No hay otros ejercicios de este grupo con tus implementos y nivel.</p>');
  }

  function vistaEntreno() {
    const b = S.borrador, r = rut(b.rid);
    const lista = b.ej.map((i, idx) => {
      const e = ej(i.exId); if (!e) return '';
      const ok = i.hechas.every(Boolean);
      return '<div class="card ex ' + (ok ? 'ok' : '') + '"><button class="nm" data-a="ej-ent" data-idx="' + idx + '">' + h(e.n) + '</button><p class="sm mut" style="margin:2px 0 0">' + i.series + ' x ' + h(i.reps) + (i.carga ? ' · ' + kg(i.carga) + ' kg' : '') + '</p>' +
        '<div class="series">' + i.hechas.map((x, s) => '<button data-a="serie" data-idx="' + idx + '" data-s="' + s + '" class="' + (x ? 'on' : '') + '" aria-pressed="' + x + '" aria-label="Serie ' + (s + 1) + '">' + (x ? '&#10003;' : (s + 1)) + '</button>').join('') + '</div></div>';
    }).join('');
    const d = UI.desc && UI.desc.fin > Date.now() ? 'Descanso ' + fmtT(Math.ceil((UI.desc.fin - Date.now()) / 1000)) : 'Descanso';
    return '<div class="bar"><div class="top" style="margin:0"><button data-a="atras" aria-label="Volver sin terminar">&larr;</button><div class="t">' + h(r.letra + ' · ' + r.nombre) + '</div><span class="big" id="cron">' + fmtT((Date.now() - b.inicio) / 1000) + '</span></div>' +
      '<div class="row" style="margin-top:6px"><span id="desc" class="grow">' + d + '</span><button data-a="desc" data-s="45">45 s</button><button data-a="desc" data-s="60">60 s</button><button data-a="desc" data-s="90">90 s</button></div></div>' +
      '<p class="sm mut">Marca cada serie al terminarla. Toca el nombre para ver cómo se hace.</p>' + lista +
      '<button class="pri" data-a="finalizar">Finalizar entrenamiento</button>';
  }

  function vistaFin() {
    const f = UI.fin;
    return '<div class="fin"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--acc)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg><h1>Rutina completada</h1>' +
      '<p class="mut">' + h(f.nombre) + '</p></div><div class="stats"><div class="stat"><b>' + f.min + ' min</b><span class="mut sm">duración</span></div><div class="stat"><b>' + f.series + '</b><span class="mut sm">series hechas</span></div></div>' +
      (f.nuevos.length ? '<div class="card"><b>Logros nuevos</b>' + f.nuevos.map(t => '<p class="sm">&#10003; ' + h(t) + '</p>').join('') + '</div>' : '') +
      '<p class="mut sm">Recuerda estirar y descansar al menos un día antes de la siguiente rutina del mismo grupo muscular.</p><button class="pri" data-a="cerrar-fin">Volver al inicio</button>';
  }

  function vistaProgreso() {
    const hoy = new Date();
    if (!UI.mes) UI.mes = { y: hoy.getFullYear(), m: hoy.getMonth() };
    const { y, m } = UI.mes, primer = new Date(y, m, 1), dm = new Date(y, m + 1, 0).getDate(), off = (primer.getDay() + 6) % 7;
    const fechas = {}; S.logs.forEach(l => { fechas[l.fecha] = (fechas[l.fecha] || 0) + 1; });
    let cal = DIAS.map(d => '<b>' + d + '</b>').join('');
    for (let i = 0; i < off; i++) cal += '<span></span>';
    for (let d = 1; d <= dm; d++) { const f = y + '-' + pad(m + 1) + '-' + pad(d); cal += '<span class="' + (fechas[f] ? 'd' : f === iso(hoy) ? 'h' : '') + '">' + d + '</span>'; }
    const delMes = S.logs.filter(l => l.fecha.slice(0, 7) === y + '-' + pad(m + 1)).length;
    const ids = []; S.logs.forEach(l => l.ej.forEach(x => { if (x.carga > 0 && ids.indexOf(x.exId) < 0) ids.push(x.exId); }));
    if (!UI.selEj || ids.indexOf(UI.selEj) < 0) UI.selEj = ids[0] || '';
    let graf = '<p class="mut sm">Cuando registres ejercicios con carga, verás aquí cómo evoluciona.</p>';
    if (UI.selEj) {
      const pts = []; S.logs.slice().sort((a, b) => a.fecha < b.fecha ? -1 : 1).forEach(l => l.ej.forEach(x => { if (x.exId === UI.selEj && x.carga > 0) pts.push(x.carga); }));
      const mx = Math.max(1, ...pts);
      graf = '<select data-c="selEj" aria-label="Ejercicio">' + ids.map(i => '<option value="' + i + '"' + (i === UI.selEj ? ' selected' : '') + '>' + h(ej(i) ? ej(i).n : i) + '</option>').join('') + '</select>' +
        '<div class="chart" role="img" aria-label="Evolución de carga">' + pts.slice(-10).map(c => '<div style="height:' + Math.round(c / mx * 100) + '%"><small>' + kg(c) + '</small></div>').join('') + '</div><p class="mut sm">Carga en kg de tus últimas sesiones.</p>';
    }
    const lg = logros();
    return '<h1>Progreso</h1><div class="stats"><div class="stat"><b>' + S.logs.length + '</b><span class="mut sm">rutinas en total</span></div><div class="stat"><b>' + racha() + '</b><span class="mut sm">semanas seguidas</span></div></div>' +
      '<div class="card"><div class="row"><button data-a="mes" data-n="-1" aria-label="Mes anterior">&larr;</button><div class="grow" style="text-align:center"><b>' + MESES[m] + ' ' + y + '</b><div class="mut sm">' + delMes + ' rutinas</div></div><button data-a="mes" data-n="1" aria-label="Mes siguiente">&rarr;</button></div><div class="cal" style="margin-top:10px">' + cal + '</div></div>' +
      '<h2>Evolución de carga</h2><div class="card">' + graf + '</div>' +
      '<h2>Checklist de logros</h2><div class="card">' + lg.map(l => '<div class="logro"><span class="ck ' + (l.ok ? 'on' : '') + '" aria-hidden="true">' + (l.ok ? '&#10003;' : '') + '</span><span>' + h(l.t) + '</span></div>').join('') +
      S.metas.map(mt => '<div class="logro"><button class="ck ' + (mt.ok ? 'on' : '') + '" data-a="meta-tog" data-id="' + mt.id + '" aria-label="Marcar meta" aria-pressed="' + mt.ok + '">' + (mt.ok ? '&#10003;' : '') + '</button><span class="grow" style="flex:1">' + h(mt.t) + '</span><button class="lnk" data-a="meta-del" data-id="' + mt.id + '" aria-label="Borrar meta">Borrar</button></div>').join('') + '</div>' +
      '<label class="f" for="meta">Agregar una meta propia</label><div class="row"><input type="text" id="meta" placeholder="Ej. hacer 10 flexiones seguidas"><button data-a="meta-add">Agregar</button></div>';
  }

  function vistaAjustes() {
    const p = S.perfil;
    const opt = (k, v, t) => '<button data-a="aj-set" data-k="' + k + '" data-v="' + v + '" class="' + (String(p[k]) === String(v) ? 'on' : '') + '" aria-pressed="' + (String(p[k]) === String(v)) + '">' + t + '</button>';
    return '<h1>Ajustes</h1>' +
      '<h2>Mi perfil</h2><label class="f" for="nombre">Nombre</label><input type="text" id="nombre" data-c="aj-nombre" value="' + h(p.nombre || '') + '">' +
      '<label class="f">Experiencia</label><div class="opts">' + opt('exp', 'nunca', 'Ninguna') + opt('exp', 'poco', 'Poca') + opt('exp', 'regular', 'Regular') + opt('exp', 'mucho', 'Mucha') + '</div>' +
      '<label class="f">Última vez que entrenaste con regularidad</label><div class="opts">' + opt('ultima', 'mas12', 'Más de un año') + opt('ultima', 'de3a12', '3 a 12 meses') + opt('ultima', 'menos3', 'Menos de 3 meses') + opt('ultima', 'ahora', 'Entreno ahora') + '</div>' +
      '<label class="f">¿Dolor, lesiones o condición de salud?</label><div class="opts">' + opt('molestias', 'true', 'Sí') + opt('molestias', 'false', 'No') + '</div>' +
      '<label class="f">Días por semana (máximo 5)</label><div class="dias">' + [1, 2, 3, 4, 5].map(n => '<button data-a="aj-set" data-k="dias" data-v="' + n + '" class="' + (p.dias === n ? 'on' : '') + '">' + n + '</button>').join('') + '</div>' +
      '<button class="sec" data-a="recrear">Guardar y recrear mi plan</button>' +
      '<h2>Mis implementos</h2>' + vistaEquipo() +
      (S.equipoCambiado ? '<div class="card warn"><p class="sm">Cambiaste tus implementos. Actualiza el plan para usarlos.</p><button class="pri" data-a="recrear">Actualizar mi plan</button></div>' : '') +
      '<h2>Respaldo</h2><p class="mut sm">Tus datos viven solo en este dispositivo. Si borras los datos del navegador o cambias de teléfono, se pierden. Descarga un respaldo de vez en cuando.</p>' +
      '<button class="sec" data-a="exportar">Descargar respaldo</button><label class="f" for="imp">Restaurar desde un respaldo</label><input type="file" id="imp" accept="application/json,.json" data-c="importar">' +
      '<h2>Aviso</h2>' + aviso() + '<button class="sec danger" data-a="borrar">Borrar todos mis datos</button>';
  }

  /* ---------- render ---------- */
  function render() {
    const app = $('#app'); let html = '', sinnav = true;
    if (!S.perfil) { html = vistaOnb(); }
    else {
      const v = vista();
      if (v) {
        if (v.t === 'rutina') html = vistaRutina(v);
        else if (v.t === 'ej') html = vistaEj(v);
        else if (v.t === 'cambiar') html = vistaCambiar(v);
        else if (v.t === 'entreno') html = vistaEntreno();
        else if (v.t === 'fin') html = vistaFin();
      } else {
        sinnav = false;
        html = (UI.tab === 'inicio' ? vistaInicio() : UI.tab === 'rutinas' ? vistaRutinas() : UI.tab === 'progreso' ? vistaProgreso() : vistaAjustes()) + nav();
      }
    }
    app.className = sinnav ? 'sinnav' : '';
    const f = document.activeElement, fid = f && f.id;
    app.innerHTML = html;
    if (fid) { const n = document.getElementById(fid); if (n && n.tagName !== 'BUTTON') n.focus(); }
  }

  /* ---------- acciones (clics) ---------- */
  const A = {
    tab: d => { UI.tab = d.t; UI.pila = []; render(); window.scrollTo(0, 0); },
    atras: () => atras(),
    'onb-set': d => { UI.onb.d[d.k] = d.v; UI.onb.err = ''; render(); },
    'onb-dias': d => { UI.onb.d.dias = parseInt(d.n, 10); render(); },
    'onb-ant': () => { UI.onb.paso = Math.max(0, UI.onb.paso - 1); render(); },
    'onb-sig': () => {
      const o = UI.onb, d = o.d;
      if (o.paso === 1 && !(d.exp && d.ultima && d.molestias && d.objetivo)) { o.err = 'Responde todas las preguntas para continuar.'; render(); return; }
      o.paso++; o.err = ''; render(); window.scrollTo(0, 0);
    },
    'onb-fin': () => {
      const d = UI.onb.d;
      S.perfil = { nombre: (d.nombre || '').trim(), exp: d.exp, ultima: d.ultima, molestias: d.molestias === 'si', objetivo: d.objetivo, dias: d.dias };
      crearPlan(1); guardar(); UI.tab = 'inicio'; UI.pila = []; render();
    },
    eq: d => {
      const i = S.equipo.indexOf(d.id);
      if (i >= 0) S.equipo.splice(i, 1); else S.equipo.push(d.id);
      if (S.perfil) S.equipoCambiado = true;
      guardar(); render();
    },
    'abrir-rutina': d => ir({ t: 'rutina', id: d.id }),
    ej: d => ir({ t: 'ej', rid: d.rid, idx: +d.idx, entreno: false }),
    'ej-ent': d => ir({ t: 'ej', rid: S.borrador.rid, idx: +d.idx, entreno: true }),
    cambiar: () => { const v = vista(); ir({ t: 'cambiar', rid: v.rid, idx: v.idx, entreno: v.entreno }); },
    'cambiar-ok': d => {
      const v = vista(), e = ej(d.id), p = Planner.prescripcion(e, S.nivel);
      aplicar(v, it => { it.exId = e.id; it.series = p.series; it.reps = p.reps; it.carga = 0; it.nota = ''; if (it.hechas) it.hechas = Array(p.series).fill(false); });
      guardar(); UI.pila.pop(); render();
    },
    variar: () => { if (confirm('Se cambiarán los ejercicios por otros del mismo grupo. ¿Continuar?')) { crearPlan(S.semilla + 7); guardar(); render(); } },
    recrear: () => {
      if (!confirm('Se creará un plan nuevo con tus datos e implementos. ¿Continuar?')) return;
      S.borrador = null; crearPlan(S.semilla); guardar(); UI.pila = []; UI.tab = 'rutinas'; render();
    },
    'aj-set': d => {
      const v = d.v === 'true' ? true : d.v === 'false' ? false : (d.k === 'dias' ? parseInt(d.v, 10) : d.v);
      S.perfil[d.k] = v; guardar(); render();
    },
    comenzar: d => {
      if (S.borrador && S.borrador.rid !== d.id && !confirm('Tienes otra rutina en curso. ¿Descartarla y empezar esta?')) return;
      if (!S.borrador || S.borrador.rid !== d.id) {
        const r = rut(d.id);
        S.borrador = { rid: d.id, inicio: Date.now(), ej: r.ejercicios.map(i => ({ exId: i.exId, series: i.series, reps: i.reps, carga: i.carga || 0, nota: i.nota || '', hechas: Array(i.series).fill(false) })) };
        guardar();
      }
      UI.pila = [{ t: 'entreno' }]; render(); window.scrollTo(0, 0); pedirPantalla();
    },
    continuar: () => { UI.pila = [{ t: 'entreno' }]; render(); pedirPantalla(); },
    descartar: () => { if (confirm('¿Descartar la rutina en curso?')) { S.borrador = null; guardar(); render(); } },
    serie: d => { const i = S.borrador.ej[+d.idx]; i.hechas[+d.s] = !i.hechas[+d.s]; guardar(); render(); },
    desc: d => { UI.desc = { fin: Date.now() + (+d.s) * 1000 }; render(); },
    finalizar: () => {
      const b = S.borrador, hechas = b.ej.reduce((a, i) => a + i.hechas.filter(Boolean).length, 0);
      if (!hechas) { if (confirm('No marcaste ninguna serie. ¿Salir sin guardar esta sesión?')) { S.borrador = null; guardar(); UI.pila = []; UI.desc = null; render(); } return; }
      const antes = logros().filter(l => l.ok).map(l => l.t);
      const r = rut(b.rid), dur = Math.round((Date.now() - b.inicio) / 60000);
      S.logs.push({ id: Date.now(), fecha: iso(new Date()), rid: b.rid, nombre: r.letra + ' · ' + r.nombre, min: dur, ej: b.ej.filter(i => i.hechas.some(Boolean)).map(i => ({ exId: i.exId, carga: i.carga || 0, series: i.hechas.filter(Boolean).length, reps: i.reps })) });
      S.borrador = null; UI.desc = null;
      const nuevos = logros().filter(l => l.ok && antes.indexOf(l.t) < 0).map(l => l.t);
      guardar(); UI.fin = { nombre: r.letra + ' · ' + r.nombre, min: Math.max(1, dur), series: hechas, nuevos: nuevos };
      UI.pila = [{ t: 'fin' }]; render(); window.scrollTo(0, 0);
    },
    'cerrar-fin': () => { UI.pila = []; UI.tab = 'inicio'; render(); },
    mes: d => { let { y, m } = UI.mes; m += +d.n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } UI.mes = { y, m }; render(); },
    'meta-add': () => { const t = $('#meta').value.trim(); if (!t) return; S.metas.push({ id: Date.now(), t: t.slice(0, 120), ok: false }); guardar(); render(); },
    'meta-tog': d => { const m = S.metas.find(x => String(x.id) === d.id); if (m) { m.ok = !m.ok; guardar(); render(); } },
    'meta-del': d => { S.metas = S.metas.filter(x => String(x.id) !== d.id); guardar(); render(); },
    exportar: () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mi-entreno-respaldo-' + iso(new Date()) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    borrar: () => { if (confirm('Se borrarán todos tus datos de este dispositivo. Esto no se puede deshacer. ¿Continuar?')) { try { localStorage.removeItem(KEY); } catch (e) { } S = vacio(); UI.pila = []; UI.onb = { paso: 0, d: { dias: 3 }, err: '' }; render(); } }
  };

  /* ---------- cambios en campos ---------- */
  const C = {
    'onb-nombre': (d, f) => { UI.onb.d.nombre = f.value.slice(0, 40); },
    'aj-nombre': (d, f) => { S.perfil.nombre = f.value.trim().slice(0, 40); guardar(); },
    discos: (d, f) => { S.discos = parseDiscos(f.value); guardar(); render(); },
    mango: (d, f) => { S.mango = num(f.value); guardar(); },
    barra: (d, f) => { S.barra = num(f.value); guardar(); },
    series: (d, f) => {
      const n = Math.min(8, Math.max(1, parseInt(f.value, 10) || 1));
      aplicar(vista(), it => { it.series = n; if (it.hechas) { while (it.hechas.length < n) it.hechas.push(false); it.hechas.length = n; } });
      guardar(); render();
    },
    reps: (d, f) => { const t = f.value.trim().slice(0, 30) || '10'; aplicar(vista(), it => { it.reps = t; }); guardar(); },
    carga: (d, f) => { const n = num(f.value); aplicar(vista(), it => { it.carga = n; }); guardar(); render(); },
    nota: (d, f) => { const t = f.value.slice(0, 500); aplicar(vista(), it => { it.nota = t; }); guardar(); },
    selEj: (d, f) => { UI.selEj = f.value; render(); },
    importar: (d, f) => {
      const file = f.files && f.files[0]; if (!file) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const o = JSON.parse(rd.result);
          if (!o || o.v !== 1 || !Array.isArray(o.logs) || !o.perfil || !o.plan || !Array.isArray(o.plan.rutinas)) throw new Error('formato');
          if (!confirm('Se reemplazarán tus datos actuales por los del respaldo. ¿Continuar?')) return;
          S = Object.assign(vacio(), o); guardar(); UI.pila = []; UI.tab = 'inicio'; render();
        } catch (e) { alert('El archivo no parece un respaldo válido de Mi Entreno.'); }
      };
      rd.readAsText(file);
    }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || !A[b.dataset.a]) return;
    A[b.dataset.a](b.dataset, b, e);
  });
  document.addEventListener('change', e => {
    const f = e.target.closest('[data-c]'); if (!f || !C[f.dataset.c]) return;
    C[f.dataset.c](f.dataset, f);
  });

  /* ---------- cronómetro y descanso ---------- */
  setInterval(() => {
    const c = $('#cron'); if (c && S.borrador) c.textContent = fmtT((Date.now() - S.borrador.inicio) / 1000);
    const d = $('#desc');
    if (d && UI.desc) {
      const r = Math.ceil((UI.desc.fin - Date.now()) / 1000);
      if (r <= 0) { UI.desc = null; d.textContent = 'Descanso terminado'; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
      else d.textContent = 'Descanso ' + fmtT(r);
    }
  }, 1000);
  function pedirPantalla() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { } }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { }); });
  }

  if (S.borrador) { UI.pila = []; }
  render();
})();
