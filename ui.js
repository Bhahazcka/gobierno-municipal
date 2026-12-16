function renderAppShell() {
  const root = document.getElementById("app-root");
  root.innerHTML = `
    <section class="flex flex-col lg:flex-row justify-between items-start gap-6">
      <div>
        <span class="text-xs font-bold tracking-wider text-blue-700 uppercase">Centro de Comando Ejecutivo del Alcalde</span>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Control Integral de Obras, POA y Trazabilidad Municipal</h1>
        <p class="text-slate-600 text-sm sm:text-base max-w-2xl mt-2">Centralización en tiempo real de las 14 Subalcaldías y Secretarías Municipales con Inteligencia Artificial y auditoría inmutable en Blockchain.</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm w-full lg:w-80 text-xs space-y-2">
        <div class="flex justify-between border-b border-slate-100 pb-1.5"><span class="text-slate-500">Nodos Subalcaldías:</span><span class="font-semibold text-emerald-600">14 / 14 Conectados</span></div>
        <div class="flex justify-between border-b border-slate-100 pb-1.5"><span class="text-slate-500">Red Blockchain Pública:</span><span class="font-semibold text-emerald-600">Bloque #849,210</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Última Auditoría IA:</span><span id="live-clock" class="font-mono font-semibold text-slate-700">Hoy, 08:00 AM</span></div>
      </div>
    </section>

    <section class="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white rounded-2xl p-5 sm:p-7 shadow-xl border border-cyan-500/30">
      <div class="flex items-center gap-3.5 mb-4">
        <div class="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 flex items-center justify-center text-xl shrink-0">✦</div>
        <div>
          <h2 class="text-lg sm:text-xl font-bold">Copiloto Ejecutivo IA — "Pregunta a tu Alcaldía"</h2>
          <p class="text-xs sm:text-sm text-slate-300">Consulta en lenguaje natural sobre ejecución presupuestaria, obras retrasadas o cuellos de botella.</p>
        </div>
      </div>
      <div id="quick-prompts" class="flex flex-wrap gap-2 mb-4">
        <button type="button" data-query="¿Qué obras tienen retraso crítico en El Alto?" class="prompt-chip bg-white/10 hover:bg-cyan-500/30 border border-white/20 text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer">⚠️ Obras con retraso crítico</button>
        <button type="button" data-query="¿Cuál es la ejecución del POA en el Distrito 8?" class="prompt-chip bg-white/10 hover:bg-cyan-500/30 border border-white/20 text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer">📊 Ejecución POA Distrito 8</button>
        <button type="button" data-query="Muéstrame trámites estancados más de 15 días" class="prompt-chip bg-white/10 hover:bg-cyan-500/30 border border-white/20 text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer">⏱️ Trámites estancados (+15 días)</button>
        <button type="button" data-query="Resumen general de salud y educación" class="prompt-chip bg-white/10 hover:bg-cyan-500/30 border border-white/20 text-xs px-3.5 py-1.5 rounded-full transition cursor-pointer">🏥 Resumen Salud y Educación</button>
      </div>
      <form id="ai-form" class="flex flex-col sm:flex-row gap-2.5 mb-4">
        <input id="ai-input" type="text" required autocomplete="off" placeholder="Ej: ¿Cuánto presupuesto ejecutó el Distrito 1 o qué pasa en Senkata?" class="flex-1 bg-slate-950/80 border border-white/25 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400" />
        <button type="submit" class="bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition cursor-pointer">Consultar IA</button>
      </form>
      <div class="bg-white/5 border-l-4 border-cyan-400 rounded-xl p-4">
        <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
          <span class="bg-cyan-400 text-slate-950 text-[11px] font-extrabold px-2 py-0.5 rounded">ANÁLISIS EN TIEMPO REAL</span>
          <span class="text-xs text-slate-400 font-mono">Fuente: Bus Central GAMEA + Registro Blockchain</span>
        </div>
        <div id="ai-response-content" class="text-sm text-slate-100 space-y-2">
          <p>Bienvenido, Sr. Alcalde. El sistema centraliza hoy <strong>Bs 1,420,500,000</strong> del POA vigente en los 14 Distritos Municipales. Se detectan <strong>3 alertas de retraso administrativo</strong> que requieren su atención.</p>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"><div class="text-xs font-semibold text-slate-500">POA Consolidado (14 Distritos)</div><div class="text-2xl font-extrabold text-slate-900 mt-1">Bs 1,420.5 M</div><div class="text-xs font-semibold text-emerald-600 mt-1">▲ 68.4% Ejecución financiera global</div></div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"><div class="text-xs font-semibold text-slate-500">Obras y Proyectos Activos</div><div class="text-2xl font-extrabold text-slate-900 mt-1">312 Obras</div><div class="text-xs font-semibold text-blue-600 mt-1">274 en plazo • 38 en observación</div></div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"><div class="text-xs font-semibold text-slate-500">Tiempo Promedio de Trámite</div><div class="text-2xl font-extrabold text-slate-900 mt-1">4.2 Días</div><div class="text-xs font-semibold text-emerald-600 mt-1">▼ -62% vs. gestión manual anterior</div></div>
      <div class="bg-white border border-slate-200 border-l-4 border-l-red-500 rounded-xl p-5 shadow-sm"><div class="text-xs font-semibold text-slate-500">Alertas Antirretraso (IA)</div><div class="text-2xl font-extrabold text-red-600 mt-1">3 Críticas</div><div class="text-xs font-semibold text-red-600 mt-1">Cuellos de botella detectados hoy</div></div>
    </section>

    <section class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div class="flex flex-wrap justify-between items-center gap-4 mb-5">
        <div><h2 class="text-lg sm:text-xl font-bold text-slate-900">Control Territorial por Subalcaldías (Distritos 1 al 14)</h2><p class="text-xs sm:text-sm text-slate-500">Haz clic en un distrito para filtrar sus obras y auditar en Blockchain.</p></div>
        <select id="status-filter" class="bg-slate-50 border border-slate-300 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700"><option value="all">Todos los Distritos (14)</option><option value="optimo">Ejecución Óptima (Verde)</option><option value="observacion">En Observación (Amarillo)</option><option value="critico">Alerta Crítica (Rojo)</option></select>
      </div>
      <div id="districts-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"></div>
    </section>

    <section class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div class="flex flex-wrap justify-between items-center gap-3 mb-5">
        <div><h2 class="text-lg sm:text-xl font-bold text-slate-900">Fiscalización de Contratos y Obras (Blockchain)</h2><p class="text-xs sm:text-sm text-slate-500">Cada hito aprobado genera un certificado criptográfico inalterable.</p></div>
        <span id="selected-district-badge" class="bg-sky-100 text-blue-800 text-xs font-bold px-3.5 py-1.5 rounded-full">Mostrando: Todos los Distritos</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead><tr class="bg-slate-50 text-slate-500 text-xs uppercase border-b-2 border-slate-200"><th class="py-3 px-3">CUCE</th><th class="py-3 px-3">Obra / Proyecto</th><th class="py-3 px-3">Distrito</th><th class="py-3 px-3">Presupuesto</th><th class="py-3 px-3">Avance</th><th class="py-3 px-3">Estado IA</th><th class="py-3 px-3">Auditoría</th></tr></thead>
          <tbody id="projects-tbody" class="divide-y divide-slate-200"></tbody>
        </table>
      </div>
    </section>
  `;
}
