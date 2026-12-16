const blockchainRecords = [
  { hash: "0x9f8a...3c1e", project: "Enlosetado Av. Costanera Tramo II (POA)", district: "Distrito 4", amount: "1,850,000", status: "Verificado" },
  { hash: "0x4b2d...8a90", project: "Equipamiento Hospital Segundo Nivel Senkata", district: "Distrito 8", amount: "2,440,500", status: "Verificado" },
  { hash: "0x7e1c...5f44", project: "Luminarias LED Inteligentes Ceja - 12 de Octubre", district: "Distrito 1", amount: "1,210,000", status: "Verificado" },
  { hash: "0x2a9f...1d07", project: "Sistema de Riego Tecnificado Comunidades Rurales", district: "Distrito 10 (Milluni)", amount: "780,000", status: "Verificado" },
  { hash: "0x6c3e...9b12", project: "Modernización Unidades Educativas Zona Norte", district: "Distrito 14", amount: "950,000", status: "Verificado" }
];

const districtProjects = [
  { code: "D1", type: "URBANO", name: "Distrito 1 — 12 de Octubre / Villa Dolores", work: "Semaforización IA y reordenamiento vial en La Ceja.", progress: 92 },
  { code: "D2", type: "URBANO", name: "Distrito 2 — Santiago II / El Kenko", work: "Drenaje pluvial y asfaltado de vías troncales.", progress: 84 },
  { code: "D3", type: "URBANO", name: "Distrito 3 — Villa Adela / Cosmos 79", work: "Centros de monitoreo vecinal y luminarias LED.", progress: 88 },
  { code: "D4", type: "URBANO", name: "Distrito 4 — Río Seco / Tunari", work: "Canalización Río Seco y parque industrial tecnológico.", progress: 79 },
  { code: "D5", type: "URBANO", name: "Distrito 5 — Huayna Potosí / Germán Busch", work: "Ampliación de centros de salud de primer nivel.", progress: 81 },
  { code: "D6", type: "URBANO", name: "Distrito 6 — Alto Lima / Ballivián", work: "Mejoramiento vial Av. Juan Pablo II y áreas verdes.", progress: 86 },
  { code: "D7", type: "URBANO", name: "Distrito 7 — San Roque / Lagunas", work: "Red de alcantarillado sanitario y polideportivos.", progress: 75 },
  { code: "D8", type: "URBANO", name: "Distrito 8 — Senkata / Ventilla", work: "Hospital Municipal y distribuidor vial Av. 6 de Marzo.", progress: 85 },
  { code: "D9", type: "RURAL", name: "Distrito 9 — Pomamaya (Rural)", work: "Caminos vecinales y apoyo productivo agropecuario.", progress: 77 },
  { code: "D10", type: "RURAL", name: "Distrito 10 — Milluni (Rural)", work: "Preservación hídrica y electrificación rural.", progress: 80 },
  { code: "D11", type: "RURAL", name: "Distrito 11 — Tacachira (Rural)", work: "Infraestructura educativa y agua potable.", progress: 73 },
  { code: "D12", type: "URBANO", name: "Distrito 12 — Chijini Alto", work: "Enlosetado de avenidas principales y alumbrado.", progress: 78 },
  { code: "D13", type: "RURAL", name: "Distrito 13 — Alto Milluni (Rural)", work: "Cosecha de agua y mejoramiento de postas de salud.", progress: 76 },
  { code: "D14", type: "URBANO", name: "Distrito 14 — Bautista Saavedra", work: "Módulos educativos digitales y seguridad ciudadana.", progress: 82 }
];

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderBlockchainTable();
  renderDistricts("ALL");
});

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`panel-${btn.getAttribute("data-tab")}`).classList.add("active");
    });
  });
}

function renderBlockchainTable() {
  const tbody = document.getElementById("blockchain-table-body");
  tbody.innerHTML = blockchainRecords.map((item) => `
    <tr>
      <td><span class="hash-code">${item.hash}</span></td>
      <td><strong>${item.project}</strong></td>
      <td>${item.district}</td>
      <td>Bs ${item.amount}</td>
      <td><span class="status-badge">✔ ${item.status}</span></td>
    </tr>
  `).join("");
}

function addNewBlock() {
  const samples = [
    { project: "Bacheo Automatizado Av. Juan Pablo II (SICOES)", district: "Distrito 6", amount: "430,000" },
    { project: "Cámaras IA Estación Teleférico Morado", district: "Distrito 1", amount: "790,000" },
    { project: "Enlosetado Plan 500 Obras Vecinales", district: "Distrito 3", amount: "610,000" }
  ];
  const pick = samples[Math.floor(Math.random() * samples.length)];
  const randomHex = "0x" + Math.random().toString(16).substring(2, 6) + "..." + Math.random().toString(16).substring(2, 6);
  blockchainRecords.unshift({ hash: randomHex, project: pick.project, district: pick.district, amount: pick.amount, status: "Verificado" });
  renderBlockchainTable();
  const blockCounter = document.getElementById("kpi-blocks");
  const currentCount = parseInt(blockCounter.textContent.replace(",", ""), 10);
  blockCounter.textContent = (currentCount + 1).toLocaleString("en-US");
  showToast(`Bloque sellado y auditado: ${randomHex}`);
}

function handleChatSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;
  appendMessage(text, "user");
  input.value = "";
  setTimeout(() => appendMessage(generateMunicipalAIReply(text), "bot"), 400);
}

function sendQuickPrompt(promptText) {
  appendMessage(promptText, "user");
  setTimeout(() => appendMessage(generateMunicipalAIReply(promptText), "bot"), 350);
}

function appendMessage(text, sender) {
  const container = document.getElementById("chat-messages");
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.innerHTML = sender === "bot" ? `<strong>AltoIA (G.A.M.E.A.):</strong> ${text}` : text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function generateMunicipalAIReply(query) {
  const q = query.toLowerCase();
  if (q.includes("sisco") || q.includes("hoja de ruta")) {
    return "Conexión SISCO activa: Tu hoja de ruta #HR-2027-4819 se encuentra en la Dirección de Administración Territorial y Catastro (Subalcaldía Distrito 1) con firma digital aprobada.";
  }
  if (q.includes("ruat") || q.includes("impuesto") || q.includes("inmueble") || q.includes("qr")) {
    return "Proforma RUAT / DATM generada: Con tu Código Catastral aplicas al 15% de descuento por pronto pago. Código QR habilitado para pago inmediato desde cualquier banco.";
  }
  if (q.includes("licencia") || q.includes("funcionamiento")) {
    return "Trámite digital conectado a Subalcaldías: Adjunta C.I., NIT, factura de luz y croquis. AltoIA valida los datos con el padrón biométrico y emite tu Licencia Provisional en 24h.";
  }
  if (q.includes("luminaria") || q.includes("reporte") || q.includes("vecinal")) {
    return "Ticket #GAMEA-9104 derivado automáticamente a la Subalcaldía de tu distrito con coordenadas GPS y trazabilidad en Blockchain para seguimiento de la Junta Vecinal.";
  }
  return "Consulta procesada por el Cerebro Municipal. Caso enrutado vía SISCO digital hacia la unidad correspondiente del G.A.M.E.A.";
}

function renderDistricts(filterCode) {
  const grid = document.getElementById("districts-grid");
  const filtered = filterCode === "ALL"
    ? districtProjects
    : filterCode === "URBANO" || filterCode === "RURAL"
      ? districtProjects.filter((d) => d.type === filterCode)
      : districtProjects.filter((d) => d.code === filterCode);

  grid.innerHTML = filtered.map((d) => `
    <div class="district-card">
      <h5>${d.name}</h5>
      <p>${d.work}</p>
      <div class="progress-bar-wrap">
        <div class="progress-bar green-bg" style="width: ${d.progress}%;"></div>
      </div>
      <div class="catastro-stats">
        <span>Ejecución POA (${d.type})</span>
        <strong class="green">${d.progress}%</strong>
      </div>
    </div>
  `).join("");
}

function filterDistricts() {
  renderDistricts(document.getElementById("district-filter").value);
}

function updateRevenueProjection(rate) {
  document.getElementById("digital-rate-label").textContent = `${rate}% Interoperabilidad`;
  const estimated = Math.round(18500000 + (rate / 100) * 14000000);
  document.getElementById("projected-bs").textContent = `Bs ${estimated.toLocaleString("en-US")}`;
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function simulateAuditRun() {
  showToast("Auditoría IA + SISCO completada: 14 Distritos sincronizados sin observaciones.");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}
