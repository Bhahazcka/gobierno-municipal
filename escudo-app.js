/**
 * ESCUDO ESCOLAR — CENTINELA MUNICIPAL v2.0 (Mapa & Ontología)
 * Copyright 2027. By TechRep SRL. All rights reserved.
 */

let map;
let markersLayer;

function crearEl(tag, clase, texto) {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function initEscudo() {
  cargarSelectorDistritos();
  initMap();
}

function cargarSelectorDistritos() {
  const sel = document.getElementById("filtro-distrito");
  if (!sel) return;
  sel.innerHTML = "";
  const optTodos = crearEl("option", "", "Todos los Distritos (El Alto)");
  optTodos.value = "TODOS";
  sel.appendChild(optTodos);

  ESCUDO_ONTOLOGY.distritos.forEach(d => {
    const opt = crearEl("option", "", d.nombre);
    opt.value = d.id;
    sel.appendChild(opt);
  });
}

function initMap() {
  map = L.map("tactical-map").setView([-16.5120, -68.1800], 12);
  const mapaServidor = ["https://", "tile.openstreetmap.", "org/", "{z}/{x}/{y}.png"].join("");
  L.tileLayer(mapaServidor, {
    attribution: "© OpenStreetMap | TechRep SRL",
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
    const colorNodo = getColorAlerta(col.nivelAlerta);

    if (col.rutaCorredor && col.rutaCorredor.length > 1) {
      const corredorLine = L.polyline(col.rutaCorredor, {
        color: colorNodo,
        weight: 4,
        opacity: 0.85,
        dashArray: col.nivelAlerta === "VERDE" ? null : "8, 6"
      });
      corredorLine.bindPopup("🛡️ " + col.corredorSeguro + " — " + col.nombre);
      corredorLine.addTo(markersLayer);
    }

    const card = crearEl("div", "school-item");
    card.onclick = () => enfocarColegio(col);

    const top = crearEl("div", "school-top");
    top.appendChild(crearEl("span", "school-name", col.nombre));
    top.appendChild(crearEl("span", "badge badge-" + col.nivelAlerta, col.nivelAlerta));

    const meta = crearEl(
      "div",
      "school-meta",
      col.distrito + " · " + col.zona + " | Qhantawi: " + col.camarasActivas + "/" + col.camarasTotal +
      " | Brigada: " + (col.brigadaQR ? col.brigadaCodigo : "Pendiente")
    );

    card.appendChild(top);
    card.appendChild(meta);
    listaEl.appendChild(card);

    const marker = L.circleMarker([col.lat, col.lng], {
      radius: 9,
      fillColor: colorNodo,
      color: "#ffffff",
      weight: 1.5,
      opacity: 1,
      fillOpacity: 0.95
    });
    marker.bindPopup(col.nombre + " (" + col.distrito + ") — " + col.estudiantes + " est.");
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
        fillOpacity: 0.9
      });
      redMarker.bindPopup("⚠ " + pr.tipo + ": " + pr.detalle);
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
    epiMarker.bindPopup("🚓 " + epi.nombre + " — Patrullas: " + epi.unidades);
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
  box.innerHTML = "";
  const puntosCercanos = ESCUDO_ONTOLOGY.puntosRojos.filter(p => p.colegioCercano === col.id);

  box.appendChild(crearEl("span", "node-chip", "🏫 " + col.nombre + " (" + col.estudiantes + " est.)"));
  box.appendChild(crearEl("span", "node-chip", "🚓 " + col.patrullaAsignada));
  box.appendChild(crearEl("span", "node-chip", "📹 Qhantawi: " + col.camarasActivas + "/" + col.camarasTotal + " activas"));
  box.appendChild(crearEl("span", "node-chip", "🛡️ " + col.corredorSeguro));

  if (puntosCercanos.length > 0) {
    puntosCercanos.forEach(p => {
      const chip = crearEl("span", "node-chip", "⚠ " + p.tipo + ": " + p.estado);
      chip.style.borderColor = "#ff3b5c";
      chip.style.color = "#ff758f";
      box.appendChild(chip);
    });
  } else {
    const okChip = crearEl("span", "node-chip", "✔ Sin focos rojos activos a <200m");
    okChip.style.borderColor = "#00ff9d";
    okChip.style.color = "#00ff9d";
    box.appendChild(okChip);
  }
}

function filtrarColegios() {
  renderAll(document.getElementById("filtro-distrito").value);
}

window.onload = initEscudo;
