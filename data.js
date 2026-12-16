const municipalities = {
  GAMEA: {
    pill: "⚡ Interoperabilidad RUAT • SISCO • IA + Blockchain", titleHTML: 'Cerebro Municipal <span class="highlight">El Alto 4.0</span>',
    desc: "Capa centralizada que unifica SISCO, RUAT y DATM del G.A.M.E.A. para auditar el POA en Blockchain y conectar las Subalcaldías de los 14 distritos.",
    auditBtn: "Auditar POA + SISCO", auditToast: "Auditoría IA + SISCO completada: 14 Distritos sincronizados.",
    poa: "86.4%", poaSub: "Sincronizado en los 14 Distritos", blocks: 1542, aiLabel: "Trámites SISCO / IA", aiCount: "52,380",
    revLabel: "Recaudación RUAT / DATM", revVal: "Bs 328.9M", coreSub: "Interoperabilidad nativa sobre la infraestructura del G.A.M.E.A. (El Alto).",
    tabIa: "🤖 Atención IA (SISCO + RUAT)", tabDist: "🏗️ 14 Distritos y Subalcaldías", tabCat: "📊 Catastro y DATM", thTerritory: "Distrito",
    iaTitle: "Asistente 24/7 — Conectado a SISCO, RUAT y DATM", iaDesc: "Consulta hojas de ruta SISCO, proformas RUAT con QR o reportes vecinales.",
    botName: "AltoIA (G.A.M.E.A.)", botWelcome: "¡Hola! Conectado con SISCO, RUAT y las 14 Subalcaldías de El Alto. ¿En qué te ayudo?",
    prompts: [
      { label: "📂 Seguimiento SISCO", text: "Consultar hoja de ruta en SISCO" },
      { label: "💰 Proforma RUAT QR", text: "Generar proforma QR RUAT inmueble" },
      { label: "🏪 Licencia Funcionamiento", text: "Requisitos Licencia de Funcionamiento" },
      { label: "💡 Reporte Vecinal", text: "Reportar luminaria quemada en mi distrito" }
    ],
    distTitle: "Monitor Territorial — 14 Distritos Municipales", distDesc: "Seguimiento físico y financiero de las 14 Subalcaldías (10 urbanos y 4 rurales).",
    catTitle: "Catastro Multifinalitario e Integración DATM / RUAT", catBar1: "81%", catStat1: "264,500 predios sincronizados RUAT", catPct1: "81%",
    catCard2: "Cobros QR (DATM Digital)", catBar2: "72%", catStat2: "Menos filas en Tesoro Municipal", catPct2: "-42% espera",
    simTitle: "Proyección Recaudación Mensual (RUAT + DATM)", baseRev: 18500000,
    records: [
      { hash: "0x9f8a...3c1e", project: "Enlosetado Av. Costanera Tramo II", district: "Distrito 4", amount: "1,850,000", status: "Verificado" },
      { hash: "0x4b2d...8a90", project: "Hospital Segundo Nivel Senkata", district: "Distrito 8", amount: "2,440,500", status: "Verificado" },
      { hash: "0x7e1c...5f44", project: "Luminarias LED Ceja - 12 de Octubre", district: "Distrito 1", amount: "1,210,000", status: "Verificado" },
      { hash: "0x2a9f...1d07", project: "Riego Tecnificado Comunidades Rurales", district: "Distrito 10", amount: "780,000", status: "Verificado" }
    ],
    sampleAdds: [
      { project: "Bacheo Av. Juan Pablo II (SICOES)", district: "Distrito 6", amount: "430,000" },
      { project: "Cámaras IA Teleférico Morado", district: "Distrito 1", amount: "790,000" }
    ],
    territories: [
      { type: "URBANO", name: "Distrito 1 — 12 de Octubre", work: "Semaforización IA y reordenamiento La Ceja.", progress: 92 },
      { type: "URBANO", name: "Distrito 2 — Santiago II", work: "Drenaje pluvial y asfaltado troncal.", progress: 84 },
      { type: "URBANO", name: "Distrito 3 — Villa Adela", work: "Monitoreo vecinal y luminarias LED.", progress: 88 },
      { type: "URBANO", name: "Distrito 4 — Río Seco", work: "Canalización Río Seco y parque industrial.", progress: 79 },
      { type: "URBANO", name: "Distrito 5 — Huayna Potosí", work: "Centros de salud de primer nivel.", progress: 81 },
      { type: "URBANO", name: "Distrito 6 — Alto Lima", work: "Mejoramiento Av. Juan Pablo II.", progress: 86 },
      { type: "URBANO", name: "Distrito 7 — San Roque", work: "Alcantarillado sanitario y polideportivos.", progress: 75 },
      { type: "URBANO", name: "Distrito 8 — Senkata", work: "Hospital Municipal y distribuidor 6 de Marzo.", progress: 85 },
      { type: "RURAL", name: "Distrito 9 — Pomamaya (Rural)", work: "Caminos vecinales y apoyo agropecuario.", progress: 77 },
      { type: "RURAL", name: "Distrito 10 — Milluni (Rural)", work: "Preservación hídrica y electrificación.", progress: 80 },
      { type: "RURAL", name: "Distrito 11 — Tacachira (Rural)", work: "Infraestructura educativa y agua potable.", progress: 73 },
      { type: "URBANO", name: "Distrito 12 — Chijini Alto", work: "Enlosetado de avenidas y alumbrado.", progress: 78 },
      { type: "RURAL", name: "Distrito 13 — Alto Milluni (Rural)", work: "Cosecha de agua y postas de salud.", progress: 76 },
      { type: "URBANO", name: "Distrito 14 — Bautista Saavedra", work: "Módulos educativos digitales.", progress: 82 }
    ]
  },
  GAMLP: {
    pill: "⚡ Interoperabilidad iGob 24/7 • SITRAM • IA + Blockchain", titleHTML: 'Cerebro Municipal <span class="highlight">La Paz 4.0</span>',
    desc: "Capa centralizada que potencia iGob 24/7, SITRAM y RUAT del G.A.M.L.P. para auditar el POA en Blockchain y monitorear los 9 Macrodistritos.",
    auditBtn: "Auditar POA + SITRAM", auditToast: "Auditoría IA + SITRAM completada: 9 Macrodistritos sincronizados.",
    poa: "89.1%", poaSub: "Sincronizado en 9 Macrodistritos", blocks: 1890, aiLabel: "Trámites iGob 24/7 / IA", aiCount: "68,410",
    revLabel: "Recaudación ATM / RUAT", revVal: "Bs 415.2M", coreSub: "Interoperabilidad nativa sobre la plataforma digital del G.A.M.L.P. (La Paz).",
    tabIa: "🤖 Atención IA (iGob + SITRAM)", tabDist: "🏗️ 9 Macrodistritos", tabCat: "📊 Catastro 3D y ATM", thTerritory: "Macrodistrito",
    iaTitle: "Asistente 24/7 — Conectado a iGob 24/7, SITRAM y RUAT", iaDesc: "Consulta trámites SITRAM, impuestos ATM/RUAT o alertas de prevención de riesgos.",
    botName: "PazIA (G.A.M.L.P.)", botWelcome: "¡Hola! Conectado con iGob 24/7, SITRAM, RUAT y las 9 Subalcaldías de La Paz. ¿Qué deseas gestionar?",
    prompts: [
      { label: "📂 Seguimiento SITRAM", text: "Consultar trámite en SITRAM" },
      { label: "💰 Proforma ATM / RUAT", text: "Generar proforma QR RUAT inmueble" },
      { label: "🏪 Licencia Actividad", text: "Requisitos Licencia Funcionamiento iGob" },
      { label: "⚠️ Alerta Riesgos", text: "Reportar obstrucción de sumidero o riesgo" }
    ],
    distTitle: "Monitor Territorial — 9 Macrodistritos Paceños", distDesc: "Seguimiento físico y financiero de las 9 Subalcaldías (7 urbanos y 2 rurales).",
    catTitle: "Catastro 3D e Integración ATM / RUAT", catBar1: "87%", catStat1: "312,000 predios georreferenciados RUAT", catPct1: "87%",
    catCard2: "Pagos Digitales (ATM / iGob)", catBar2: "79%", catStat2: "Trámites tributarios 100% en línea", catPct2: "-48% espera",
    simTitle: "Proyección Recaudación Mensual (ATM + RUAT)", baseRev: 24000000,
    records: [
      { hash: "0x8c4f...2e19", project: "Estabilización Taludes y Drenaje Cotahuma", district: "Cotahuma", amount: "3,120,000", status: "Verificado" },
      { hash: "0x3a91...7b04", project: "Corredor Vial Puente Gemelo - Obrajes", district: "Sur", amount: "2,680,000", status: "Verificado" },
      { hash: "0x5d2e...8c33", project: "Equipamiento Hospital La Portada", district: "Max Paredes", amount: "1,940,000", status: "Verificado" },
      { hash: "0x9e0c...6d51", project: "Mantenimiento Caminos y Puente Zongo", district: "Zongo (Rural)", amount: "720,000", status: "Verificado" }
    ],
    sampleAdds: [
      { project: "Semaforización IA Av. Camacho y Prado", district: "Centro", amount: "650,000" },
      { project: "Canalización Río Orkojahuira Tramo IV", district: "San Antonio", amount: "1,150,000" }
    ],
    territories: [
      { type: "URBANO", name: "Macrodistrito 1 — Cotahuma", work: "Estabilización de suelos y gradas seguras.", progress: 91 },
      { type: "URBANO", name: "Macrodistrito 2 — Max Paredes", work: "Reordenamiento comercial Eloy Salmón.", progress: 86 },
      { type: "URBANO", name: "Macrodistrito 3 — Periférica", work: "Asfaltado de vías conectores.", progress: 84 },
      { type: "URBANO", name: "Macrodistrito 4 — San Antonio", work: "Canalización de ríos y parques zonales.", progress: 88 },
      { type: "URBANO", name: "Macrodistrito 5 — Sur", work: "Gestión inteligente de tráfico y drenaje.", progress: 93 },
      { type: "URBANO", name: "Macrodistrito 6 — Mallasa", work: "Infraestructura turística y ambiental.", progress: 85 },
      { type: "URBANO", name: "Macrodistrito 7 — Centro", work: "Movilidad sostenible y fibra óptica.", progress: 90 },
      { type: "RURAL", name: "Macrodistrito 8 — Hampaturi (Rural)", work: "Riego tecnificado y apoyo productivo.", progress: 79 },
      { type: "RURAL", name: "Macrodistrito 9 — Zongo (Rural)", work: "Mantenimiento vial y electrificación.", progress: 76 }
    ]
  }
};
