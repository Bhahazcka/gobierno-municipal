/**
 * ESCUDO ESCOLAR — CENTINELA MUNICIPAL (Lógica Táctica & Mapa)
 * Copyright 2027. By TechRep SRL. All rights reserved.
 */

let map;
let markersLayer;

function initEscudo() {
  cargarSelectorDistritos();
  initMap();
}

function cargarSelectorDistritos() {
  const sel = document.getElementById("filtro-distrito");
  if (!sel) return;
  sel.innerHTML = "";

  const optTodos = document.createElement("option");
  optTodos.value = "TODOS";
  optTodos.textContent = "Todos los Distritos (El Alto)";
  sel.appendChild(optTodos);

  ESCUDO_ONTOLOGY.distritos.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.id;
    opt.textContent = d.nombre;
    sel.appendChild(opt);
  });
}

function initMap() {
  map = L.map("tactical-map").setView([-16.5120, -68.1800], 12);
   const mapaServidor = ["https://", "{s}.basemaps.", "cartocdn.", "com/dark_all/", "{z}/{x}/{y}{r}.png"].join("");
  L.tileLayer(mapaServidor, {
    attribution: "© OpenStreetMap © CARTO | TechRep SRL",
    maxZoom: 19
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
  renderAll("TODOS");
}

function getColorAlerta(nivel) {
  if (nivel === "ROJO") return "#ff3b5c";
  if (nivel === "AMARILLO") return "#ffb703";
  return "#00ff9d";
}

function renderAll(distritoFiltro) {
  markersLayer.clearLayers();
  const listaEl = document.getElementById("lista-colegios");
  listaEl.innerHTML = "";

  const colegios = ESCUDO_ONTOLOGY.unidadesEducativas.filter(
    c => distritoFiltro === "TODOS" || c.distrito === distritoFiltro
  );
  document.getElementById("contador-colegios").textContent = colegios.length + " nodos";

  colegios.forEach(col => {
    const card = document.createElement("div");
    card.className = "school-item";
    card.onclick = () => enfocarColegio(col);
    card.innerHTML =
      '<div class="school-top"><span class="school-name">' + col.nombre + '</span>' +
      '<span class="badge badge-' + col.nivelAlerta + '">' + col.nivelAlerta + '</span></div>' +
      '<div class="school-meta"><strong>' + col.distrito + '</strong> · ' + col.zona + '<br/>' +
      'Cámaras Qhantawi: <strong>' + col.camarasActivas + '/' + col.camarasTotal + '</strong> | ' +
      'Brigada QR: <strong>' + (col.brigadaQR ? "Activa" : "Pendiente") + '</strong></div>';
    listaEl.appendChild(card);

    const marker = L.circleMarker([col.lat, col.lng], {
      radius: 9,
      fillColor: getColorAlerta(col.nivelAlerta),
      color: "#ffffff",
      weight: 1.5,
      opacity: 1,
      fillOpacity: 0.9
    });
    marker.bindPopup(
      '<div style="color:#111; font-size:13px;"><strong>' + col.nombre + '</strong><br/>' +
      'Distrito: ' + col.distrito + ' (' + col.zona + ')<br/>' +
      'Estudiantes: ' + col.estudiantes + '<br/>' +
      'Cámaras activas: ' + col.camarasActivas + '/' + col.camarasTotal + '<br/>' +
      'Corredor: ' + col.corredorSeguro + '</div>'
    );
    marker.on("click", () => actualizarOntologia(col));
    marker.addTo(markersLayer);
  });

  ESCUDO_ONTOLOGY.puntosRojos
    .filter(p => distritoFiltro === "TODOS" || p.distrito === distritoFiltro)
    .forEach(pr => {
      const redMarker = L.circleMarker([pr.lat, pr.lng], {
        radius: 7,
        fillColor: "#ff3b5c",
        color: "#ffb703",
        weight: 2,
        fillOpacity: 0.85
      });
      redMarker.bindPopup(
        '<div style="color:#111; font-size:12px;"><strong style="color:#c9184a;">⚠ ' + pr.tipo + '</strong><br/>' +
        pr.detalle + '<br/>Estado: <strong>' + pr.estado + '</strong></div>'
      );
      redMarker.addTo(markersLayer);
    });

  ESCUDO_ONTOLOGY.epis.forEach(epi => {
    const epiMarker = L.circleMarker([epi.lat, epi.lng], {
      radius: 8,
      fillColor: "#00f0ff",
      color: "#050912",
      weight: 2,
      fillOpacity: 0.95
    });
    epiMarker.bindPopup(
      '<div style="color:#111; font-size:12px;"><strong>🚓 ' + epi.nombre + '</strong><br/>' +
      'Patrullas asignadas: ' + epi.unidades + '</div>'
    );
    epiMarker.addTo(markersLayer);
  });

  renderAlertas();
}

function enfocarColegio(col) {
  map.setView([col.lat, col.lng], 15);
  actualizarOntologia(col);
}

function actualizarOntologia(col) {
  const box = document.getElementById("ontology-nodes");
  const puntosCercanos = ESCUDO_ONTOLOGY.puntosRojos.filter(p => p.colegioCercano === col.id);
  let html =
    '<span class="node-chip">🏫 ' + col.nombre + ' (' + col.estudiantes + ' est.)</span>' +
    '<span class="node-chip">🚓 ' + col.patrullaAsignada + '</span>' +
    '<span class="node-chip">📹 Qhantawi: ' + col.camarasActivas + '/' + col.camarasTotal + ' activas</span>' +
    '<span class="node-chip">🛡️ ' + col.corredorSeguro + '</span>';

  if (puntosCercanos.length > 0) {
    puntosCercanos.forEach(p => {
      html += '<span class="node-chip" style="border-color:#ff3b5c; color:#ff758f;">⚠ ' + p.tipo + ': ' + p.estado + '</span>';
    });
  } else {
    html += '<span class="node-chip" style="border-color:#00ff9d; color:#00ff9d;">✔ Sin focos rojos activos a &lt;200m</span>';
  }
  box.innerHTML = html;
}

function filtrarColegios() {
  const val = document.getElementById("filtro-distrito").value;
  renderAll(val);
}

function consultarIA(tipo) {
  const box = document.getElementById("ai-response");
  if (tipo === "criticos") {
    box.innerHTML =
      "<strong>Alerta Prioritaria (2 nodos críticos):</strong><br/>" +
      "1. <strong>U.E. Marcelo Quiroga Santa Cruz (D-6):</strong> 4 cámaras Qhantawi sin enlace + bar clandestino reincidente a 95m.<br/>" +
      "2. <strong>U.E. Juan Capriles (D-4):</strong> 3 cámaras caídas en Extranca Río Seco y Brigada QR aún sin activar.";
  } else if (tipo === "despliegue") {
    box.innerHTML =
      "<strong>Plan Óptimo Guardia Municipal (Turno Noche 18:30):</strong><br/>" +
      "• Asignar 2 binomios en <strong>Corredor Feria 16 de Julio (D-6)</strong>.<br/>" +
      "• Asignar 1 patrulla móvil en <strong>Extranca Río Seco (D-4)</strong> hasta restablecer fibra óptica.<br/>" +
      "• Cobertura proyectada: <strong>3,130 estudiantes protegidos</strong>.";
  } else {
    box.innerHTML =
      "<strong>Análisis de Reincidencia (Blockchain Audit):</strong><br/>" +
      "Se detectó que el local <strong>ROJO-01 (D-6)</strong> rompió precinto de clausura 2 veces en 30 días. Se generó automáticamente expediente digital para Intendencia y Fiscalía.";
  }
}

function renderAlertas() {
  const feed = document.getElementById("feed-alertas");
  feed.innerHTML = "";
  ESCUDO_ONTOLOGY.alertasTiempoReal.forEach(a => {
    const isResolved = a.estado.includes("RESUELTO");
    const div = document.createElement("div");
    div.className = "alert-card " + (isResolved ? "resolved" : "");
    div.innerHTML =
      '<div style="display:flex; justify-content:space-between; font-weight:700;">' +
      '<span>[' + a.hora + '] ' + a.distrito + ' · ' + a.id + '</span>' +
      '<span style="color:' + (isResolved ? "#00ff9d" : "#ffb703") + ';">' + a.estado + '</span></div>' +
      '<div style="margin-top:3px; color:#fff;"><strong>' + a.colegio + '</strong></div>' +
      '<div style="color:var(--text-muted); margin-top:2px;">' + a.descripcion + '</div>' +
      '<div style="font-size:0.7rem; color:#8fa3bf; margin-top:3px;">Origen: ' + a.origen + '</div>' +
      '<span class="hash-tag">Tx Hash: ' + a.hashBlockchain + '</span>';
    feed.appendChild(div);
  });
}

function simularAlertaBrigada() {
  const ahora = new Date();
  const horaStr = ahora.getHours().toString().padStart(2, "0") + ":" + ahora.getMinutes().toString().padStart(2, "0");
  const randomHash = "0x" + Math.random().toString(16).substring(2, 8) + "..." + Math.random().toString(16).substring(2, 8);
  ESCUDO_ONTOLOGY.alertasTiempoReal.unshift({
    id: "ALT-" + Math.floor(9085 + Math.random() * 90),
    hora: horaStr,
    distrito: "D-8",
    colegio: "U.E. 25 de Julio - Senkata",
    origen: "Brigada QR #209 (Simulacro Vivo)",
    descripcion: "Reporte ciudadano: Congestión y transporte informal bloqueando corredor seguro en salida.",
    estado: "DESPACHADO A EPI-08",
    hashBlockchain: randomHash
  });
  renderAlertas();
  map.setView([-16.5612, -68.1854], 15);
}

window.onload = initEscudo;
