# Mi Entreno

App de ejercicio que funciona en el navegador del celular. No depende de Claude ni de ninguna suscripción.
Genera rutinas según tu nivel, los días que quieras entrenar (1 a 5) y los implementos que tengas.
Tus datos se guardan en tu dispositivo.

## Probarla en tu computador
Abre `index.html` con doble clic. Funciona, pero no se puede instalar en el celular desde ahí.

## Publicarla gratis para usarla en el celular
Necesitas una dirección https. Las dos formas más simples:

**Netlify Drop (sin cuenta de programación)**
1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta `mi-entreno` completa.
3. Te da una dirección. Ábrela en el celular.

**GitHub Pages**
1. Crea un repositorio en GitHub y sube estos archivos.
2. En Settings, Pages, elige la rama principal.
3. Abre la dirección que te muestra.

## Instalarla en el celular
- Android (Chrome): menú de tres puntos, "Instalar app" o "Agregar a la pantalla de inicio".
- iPhone (Safari): botón compartir, "Agregar a pantalla de inicio".

## Importante sobre tus datos
- Se guardan solo en el navegador de ese dispositivo. Si borras los datos del navegador o cambias de teléfono, se pierden.
- En Ajustes, "Descargar respaldo" guarda un archivo con todo. "Restaurar" lo vuelve a cargar.
- Descarga un respaldo de vez en cuando.

## Cómo está hecha
- `data.js`: implementos, grupos musculares y ejercicios (94, con pasos y errores comunes). Para agregar un ejercicio, copia una línea `E(...)`.
- `planner.js`: evaluación de nivel, armado de rutinas y calculadora de discos.
- `app.js`, `styles.css`, `index.html`: pantallas.
- `sw.js`, `manifest.webmanifest`, íconos: para instalarla y usarla sin internet. Si cambias archivos, sube el número de `VERSION` en `sw.js`.
- `test_planner.js`: pruebas del generador (`node test_planner.js`).

## Aviso
La app es orientativa y no reemplaza la evaluación de un profesional de salud o de ejercicio.

## Pendiente para una segunda etapa
- Videos o animaciones de cada ejercicio dentro de la app.
- Cuentas de usuario y datos en la nube, para varias personas y varios dispositivos.
- Reconocimiento de implementos por foto (necesita un servicio de IA externo).
