# Project Rules - GovTech Cerebro Municipal (`gobierno-municipal.vercel.app`)

## Identidad y Estándares Corporativos
- **Empresa:** TechRep SRL (División GovTech & Smart Cities — Bolivia).
- **Footer Obligatorio:** `Copyright 2027. By TechRep SRL. All rights reserved.`
- **Estética:** Interfaz GovTech de alto contraste (azul tecnológico profundo `#050912` / `#0d152a`, acentos cian `#00f0ff` y verde neón `#00ff9d`), 100% responsiva (Android, iOS y Desktop).
- **Despliegue:** GitHub (`Bhahazcka/gobierno-municipal`) conectado a Vercel (`https://vercel.app`).

## Estructura del Repositorio
- `index.html`: Panel principal Cerebro Municipal con selector dual **G.A.M.E.A. (El Alto)** y **G.A.M.L.P. (La Paz)**, Auditoría Blockchain (POA/SICOES), Asistente IA (SISCO + RUAT), Monitor de Distritos/Subalcaldías, Catastro/DATM, Salud Pública 4.0 y botón de retorno a `https://vercel.app`.
- `styles.css`: Hoja de estilos del portal municipal.
- `data.js` & `app.js`: Datos estructurados de municipios y lógica interactiva principal.
- `ui.js`: Componentes auxiliares de interfaz.
- `salud.js` & `salud-loader.js`: Módulo de Red Integrada de Salud Municipal, inventario SUS en Blockchain y fichas Cero Filas.
- `escudo-escolar.html`, `escudo-styles.css`, `escudo-data.js`, `escudo-app.js`, `escudo-tools.js`: Sub-módulo Comando Escudo Escolar.

## Conexión con el Ecosistema TechRep SRL
- **Portal Corporativo:** `https://vercel.app` (enlazado desde el botón `← Portal TechRep` en la barra superior de `index.html`).
- **Demo Municipal:** `https://vercel.app` (enlazado desde el menú y la sección `#sectores` de `techrep-web`).

## Reglas de Sincronización
- Entregar siempre archivos completos listos para reemplazar en GitHub sin fragmentos parciales.
- Mantener este archivo `project_rules.md` actualizado en cada iteración para coordinación entre IA y repositorio.
