/**
 * ESCUDO ESCOLAR — HERRAMIENTAS TÁCTICAS (IA, Credencial QR & Orden PDF)
 * Copyright 2027. By TechRep SRL. All rights reserved.
 */

function consultarIA(tipo) {
  const box = document.getElementById("ai-response");
  box.innerHTML = "";
  if (tipo === "criticos") {
    box.appendChild(crearEl("div", "", "ALERTA PRIORITARIA (2 nodos críticos):"));
    box.appendChild(crearEl("div", "", "1. U.E. Marcelo Quiroga Santa Cruz (D-6): 4 cámaras sin enlace + bar reincidente a 95m."));
    box.appendChild(crearEl("div", "", "2. U.E. Juan Capriles (D-4): 3 cámaras caídas en Extranca Río Seco y Brigada QR pendiente."));
  } else if (tipo === "despliegue") {
    box.appendChild(crearEl("div", "", "PLAN ÓPTIMO GUARDIA MUNICIPAL (Turno Noche 18:30):"));
    box.appendChild(crearEl("div", "", "• Asignar 2 binomios en Corredor Feria 16 de Julio (D-6)."));
    box.appendChild(crearEl("div", "", "• Asignar 1 patrulla móvil en Extranca Río Seco (D-4). Cobertura: 3,130 estudiantes."));
  } else {
    box.appendChild(crearEl("div", "", "ANÁLISIS DE REINCIDENCIA (Blockchain Audit):"));
    box.appendChild(crearEl("div", "", "Local ROJO-01 (D-6) rompió precinto 2 veces en 30 días. Expediente enviado a Intendencia y Fiscalía."));
  }
}

function renderAlertas() {
  const feed = document.getElementById("feed-alertas");
  feed.innerHTML = "";
  ESCUDO_ONTOLOGY.alertasTiempoReal.forEach(a => {
    const isResolved = a.estado.includes("RESUELTO");
    const div = crearEl("div", "alert-card " + (isResolved ? "resolved" : ""));

    const head = crearEl("div", "");
    head.style.display = "flex";
    head.style.justifyContent = "space-between";
    head.style.fontWeight = "700";
    head.appendChild(crearEl("span", "", "[" + a.hora + "] " + a.distrito + " · " + a.id));
    const st = crearEl("span", "", a.estado);
    st.style.color = isResolved ? "#00ff9d" : "#ffb703";
    head.appendChild(st);

    const colTitle = crearEl("div", "", a.colegio);
    colTitle.style.fontWeight = "700";
    colTitle.style.color = "#fff";
    colTitle.style.marginTop = "3px";

    const desc = crearEl("div", "", a.descripcion);
    desc.style.color = "var(--text-muted)";
    desc.style.marginTop = "2px";

    div.appendChild(head);
    div.appendChild(colTitle);
    div.appendChild(desc);
    div.appendChild(crearEl("span", "hash-tag", "Tx Hash: " + a.hashBlockchain));
    feed.appendChild(div);
  });
}

function abrirModalQR() {
  const sel = document.getElementById("qr-colegio-select");
  if (sel && sel.options.length === 0) {
    ESCUDO_ONTOLOGY.unidadesEducativas.forEach(col => {
      const opt = crearEl("option", "", col.distrito + " — " + col.nombre);
      opt.value = col.id;
      sel.appendChild(opt);
    });
  }
  actualizarCredencialQR();
  document.getElementById("modal-qr").classList.add("active");
}

function cerrarModal(id) {
  document.getElementById(id).classList.remove("active");
}

function actualizarCredencialQR() {
  const colId = document.getElementById("qr-colegio-select").value;
  const col = ESCUDO_ONTOLOGY.unidadesEducativas.find(c => c.id === colId) || ESCUDO_ONTOLOGY.unidadesEducativas[0];
  document.getElementById("qr-badge-code").textContent = col.brigadaCodigo + " | VERIFICADO GAMEA";
  document.getElementById("qr-school-label").textContent = col.nombre + " (" + col.distrito + ")";
}

function enviarReporteBrigada(tipoIncidente) {
  const colId = document.getElementById("qr-colegio-select").value;
  const col = ESCUDO_ONTOLOGY.unidadesEducativas.find(c => c.id === colId) || ESCUDO_ONTOLOGY.unidadesEducativas[0];
  const ahora = new Date();
  const horaStr = ahora.getHours().toString().padStart(2, "0") + ":" + ahora.getMinutes().toString().padStart(2, "0");
  const randomHash = "0x" + Math.random().toString(16).substring(2, 8) + "..." + Math.random().toString(16).substring(2, 8);

  ESCUDO_ONTOLOGY.alertasTiempoReal.unshift({
    id: "ALT-" + Math.floor(9085 + Math.random() * 90),
    hora: horaStr,
    distrito: col.distrito,
    colegio: col.nombre,
    origen: "App Móvil Brigada (" + col.brigadaCodigo + ")",
    descripcion: "Reporte QR en tiempo real: " + tipoIncidente + " en " + col.corredorSeguro + ".",
    estado: "DESPACHADO A " + col.patrullaAsignada.split(" - ")[0],
    hashBlockchain: randomHash
  });

  renderAlertas();
  cerrarModal("modal-qr");
  enfocarColegio(col);
}

function abrirOrdenOperativo() {
  const hoy = new Date().toLocaleDateString("es-BO", { year: "numeric", month: "long", day: "numeric" });
  const folio = "GAMEA-SSC-OP-" + Math.floor(1000 + Math.random() * 9000);
  const hashDoc = "0x" + Math.random().toString(16).substring(2, 10) + "f9a2c4" + Math.random().toString(16).substring(2, 8);

  const cont = document.getElementById("orden-operativo-body");
  cont.innerHTML = "";

  const paper = crearEl("div", "doc-paper");
  paper.appendChild(crearEl("h4", "", "Gobierno Autónomo Municipal de El Alto (GAMEA) — Orden de Operativo Escolar"));
  paper.appendChild(crearEl("p", "", "N° Orden: " + folio + " | Fecha: " + hoy));
  paper.appendChild(crearEl("p", "", "Unidades Ejecutoras: Guardia Municipal, Intendencia, EPIs Policiales y Defensoría de la Niñez."));

  const tabla = crearEl("table", "doc-table");
  const thead = crearEl("thead");
  const trHead = crearEl("tr");
  ["#", "Distrito / Unidad Educativa", "Foco de Riesgo Detectado", "Acción Dispuesta"].forEach(t => {
    trHead.appendChild(crearEl("th", "", t));
  });
  thead.appendChild(trHead);
  tabla.appendChild(thead);

  const tbody = crearEl("tbody");
  ESCUDO_ONTOLOGY.puntosRojos.forEach((pr, idx) => {
    const col = ESCUDO_ONTOLOGY.unidadesEducativas.find(c => c.id === pr.colegioCercano);
    const tr = crearEl("tr");
    tr.appendChild(crearEl("td", "", String(idx + 1)));
    tr.appendChild(crearEl("td", "", pr.distrito + " — " + (col ? col.nombre : pr.colegioCercano)));
    tr.appendChild(crearEl("td", "", pr.tipo + ": " + pr.detalle));
    tr.appendChild(crearEl("td", "", pr.estado));
    tbody.appendChild(tr);
  });
  tabla.appendChild(tbody);
  paper.appendChild(tabla);

  const sello = crearEl("p", "", "Sello Blockchain TechRep Core: " + hashDoc + " — Cumplimiento Ley 548 (Cero perfilamiento de menores).");
  sello.style.marginTop = "10px";
  sello.style.fontWeight = "700";
  paper.appendChild(sello);

  cont.appendChild(paper);
  document.getElementById("modal-orden").classList.add("active");
}

function imprimirOrdenPDF() {
  window.print();
}
