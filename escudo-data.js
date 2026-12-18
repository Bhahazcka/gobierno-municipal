/**
 * ESCUDO ESCOLAR — CENTINELA MUNICIPAL (GAMEA - EL ALTO)
 * Ontología Palantir, Corredores Seguros & Trazabilidad Blockchain
 * Copyright 2027. By TechRep SRL. All rights reserved.
 */

const ESCUDO_ONTOLOGY = {
  meta: {
    municipio: "Gobierno Autónomo Municipal de El Alto (GAMEA)",
    sistema: "Escudo Escolar — Centinela Municipal v2.0",
    coberturaDistritos: 14,
    unidadesEducativasMonitoreadas: 412,
    camarasQhantawiTotal: 1280,
    camarasOperativas: 1094,
    brigadasPadresActivas: 386,
    tiempoRespuestaPromedioMin: 6.4
  },

  distritos: [
    { id: "D-1", nombre: "Distrito 1 (Ceja / Villa Dolores / Satélite)", riesgo: "ALTO", colegios: 48, incidentesMes: 19, lat: -16.5165, lng: -68.1580 },
    { id: "D-2", nombre: "Distrito 2 (Nuevos Horizontes / Kenko)", riesgo: "MEDIO", colegios: 42, incidentesMes: 11, lat: -16.5350, lng: -68.1720 },
    { id: "D-3", nombre: "Distrito 3 (Villa Adela / Cosmos 79 / Primera de Mayo)", riesgo: "ALTO", colegios: 56, incidentesMes: 22, lat: -16.5220, lng: -68.2050 },
    { id: "D-4", nombre: "Distrito 4 (Río Seco / Tunari / Mercedario)", riesgo: "ALTO", colegios: 45, incidentesMes: 18, lat: -16.4890, lng: -68.1980 },
    { id: "D-5", nombre: "Distrito 5 (Huayna Potosí / Germán Busch)", riesgo: "MEDIO", colegios: 38, incidentesMes: 9, lat: -16.4750, lng: -68.1790 },
    { id: "D-6", nombre: "Distrito 6 (16 de Julio / Ballivián / Alto Lima)", riesgo: "CRITICO", colegios: 51, incidentesMes: 27, lat: -16.4945, lng: -68.1665 },
    { id: "D-7", nombre: "Distrito 7 (San Roque / Laguna)", riesgo: "BAJO", colegios: 24, incidentesMes: 4, lat: -16.4580, lng: -68.2210 },
    { id: "D-8", nombre: "Distrito 8 (Senkata / Ventilla / 25 de Julio)", riesgo: "ALTO", colegios: 49, incidentesMes: 21, lat: -16.5640, lng: -68.1880 }
  ],

  unidadesEducativas: [
    {
      id: "UE-001",
      nombre: "U.E. Técnico Humanístico Don Bosco",
      distrito: "D-1",
      zona: "La Ceja / Villa Dolores",
      lat: -16.5092,
      lng: -68.1618,
      estudiantes: 1450,
      turnos: ["Mañana", "Tarde"],
      camarasTotal: 8,
      camarasActivas: 8,
      brigadaQR: true,
      brigadaCodigo: "BRIG-D1-014",
      patrullaAsignada: "EPI Satélite - Móvil 14",
      nivelAlerta: "VERDE",
      corredorSeguro: "Corredor Ceja - Av. Antofagasta",
      rutaCorredor: [
        [-16.5065, -68.1632],
        [-16.5092, -68.1618],
        [-16.5115, -68.1590],
        [-16.5130, -68.1560]
      ]
    },
    {
      id: "UE-002",
      nombre: "U.E. Marcelo Quiroga Santa Cruz",
      distrito: "D-6",
      zona: "Zona 16 de Julio",
      lat: -16.4958,
      lng: -68.1689,
      estudiantes: 1620,
      turnos: ["Mañana", "Tarde", "Noche"],
      camarasTotal: 10,
      camarasActivas: 6,
      brigadaQR: true,
      brigadaCodigo: "BRIG-D6-142",
      patrullaAsignada: "EPI 16 de Julio - Móvil 07",
      nivelAlerta: "ROJO",
      corredorSeguro: "Corredor Feria 16 - Plaza Libertad",
      rutaCorredor: [
        [-16.4980, -68.1715],
        [-16.4958, -68.1689],
        [-16.4938, -68.1668],
        [-16.4920, -68.1650]
      ]
    },
    {
      id: "UE-003",
      nombre: "U.E. Simón Bolívar",
      distrito: "D-3",
      zona: "Villa Adela",
      lat: -16.5215,
      lng: -68.2012,
      estudiantes: 1380,
      turnos: ["Mañana", "Tarde"],
      camarasTotal: 6,
      camarasActivas: 4,
      brigadaQR: true,
      brigadaCodigo: "BRIG-D3-088",
      patrullaAsignada: "EPI Villa Adela - Móvil 03",
      nivelAlerta: "AMARILLO",
      corredorSeguro: "Corredor Av. Bolivia - Plaza Cívica",
      rutaCorredor: [
        [-16.5240, -68.1985],
        [-16.5215, -68.2012],
        [-16.5190, -68.2040]
      ]
    },
    {
      id: "UE-004",
      nombre: "U.E. Juan Capriles",
      distrito: "D-4",
      zona: "Río Seco",
      lat: -16.4875,
      lng: -68.1945,
      estudiantes: 1510,
      turnos: ["Mañana", "Tarde", "Noche"],
      camarasTotal: 8,
      camarasActivas: 5,
      brigadaQR: false,
      brigadaCodigo: "BRIG-D4-PEND",
      patrullaAsignada: "EPI Río Seco - Móvil 11",
      nivelAlerta: "ROJO",
      corredorSeguro: "Corredor Extranca Río Seco",
      rutaCorredor: [
        [-16.4900, -68.1975],
        [-16.4875, -68.1945],
        [-16.4850, -68.1920]
      ]
    },
    {
      id: "UE-005",
      nombre: "U.E. 25 de Julio - Senkata",
      distrito: "D-8",
      zona: "Senkata",
      lat: -16.5612,
      lng: -68.1854,
      estudiantes: 1740,
      turnos: ["Mañana", "Tarde"],
      camarasTotal: 8,
      camarasActivas: 7,
      brigadaQR: true,
      brigadaCodigo: "BRIG-D8-209",
      patrullaAsignada: "EPI Senkata - Móvil 09",
      nivelAlerta: "AMARILLO",
      corredorSeguro: "Corredor Av. 6 de Marzo - Senkata",
      rutaCorredor: [
        [-16.5585, -68.1872],
        [-16.5612, -68.1854],
        [-16.5660, -68.1830]
      ]
    },
    {
      id: "UE-006",
      nombre: "U.E. Pedro Domingo Murillo",
      distrito: "D-2",
      zona: "Ciudad Satélite / Nuevos Horizontes",
      lat: -16.5310,
      lng: -68.1695,
      estudiantes: 1290,
      turnos: ["Mañana", "Tarde"],
      camarasTotal: 6,
      camarasActivas: 6,
      brigadaQR: true,
      brigadaCodigo: "BRIG-D2-051",
      patrullaAsignada: "EPI Satélite - Móvil 15",
      nivelAlerta: "VERDE",
      corredorSeguro: "Corredor Plan 482 - Av. Panorámica",
      rutaCorredor: [
        [-16.5340, -68.1720],
        [-16.5310, -68.1695],
        [-16.5275, -68.1665]
      ]
    }
  ],

  puntosRojos: [
    {
      id: "ROJO-01",
      tipo: "Bar Clandestino Reincidente",
      detalle: "Expendio de bebidas alcohólicas a <120m de U.E. Marcelo Quiroga",
      distrito: "D-6",
      lat: -16.4968,
      lng: -68.1678,
      estado: "CLAUSURADO - VIGILANCIA ACTIVA",
      colegioCercano: "UE-002"
    },
    {
      id: "ROJO-02",
      tipo: "Foco de Microtráfico / Merodeo",
      detalle: "Reportes de brigada escolar en callejón lateral turno noche",
      distrito: "D-6",
      lat: -16.4949,
      lng: -68.1698,
      estado: "INTERVENCIÓN FELCN / GUARDIA",
      colegioCercano: "UE-002"
    },
    {
      id: "ROJO-03",
      tipo: "Transporte Informal sin Registro",
      detalle: "Minibuses sin placa visible captando escolares en salida tarde",
      distrito: "D-3",
      lat: -16.5226,
      lng: -68.2025,
      estado: "CONTROL INTENDENCIA",
      colegioCercano: "UE-003"
    },
    {
      id: "ROJO-04",
      tipo: "Punto Ciego / Luminaria Quemada",
      detalle: "3 cámaras Qhantawi sin enlace de fibra óptica en Extranca Río Seco",
      distrito: "D-4",
      lat: -16.4883,
      lng: -68.1958,
      estado: "ORDEN TÉCNICA GAMEA #409",
      colegioCercano: "UE-004"
    },
    {
      id: "ROJO-05",
      tipo: "Cruce Vial de Alto Riesgo",
      detalle: "Falta de pasarela y semáforo intermitente en horario 12:30",
      distrito: "D-8",
      lat: -16.5621,
      lng: -68.1862,
      estado: "GUARDIA VIAL DESPLEGADA",
      colegioCercano: "UE-005"
    }
  ],

  epis: [
    { id: "EPI-01", nombre: "EPI Satélite (D-1)", lat: -16.5130, lng: -68.1560, unidades: 4 },
    { id: "EPI-03", nombre: "EPI Villa Adela (D-3)", lat: -16.5190, lng: -68.2040, unidades: 3 },
    { id: "EPI-04", nombre: "EPI Río Seco (D-4)", lat: -16.4850, lng: -68.1920, unidades: 3 },
    { id: "EPI-06", nombre: "EPI 16 de Julio (D-6)", lat: -16.4920, lng: -68.1650, unidades: 5 },
    { id: "EPI-08", nombre: "EPI Senkata (D-8)", lat: -16.5660, lng: -68.1830, unidades: 4 }
  ],

  alertasTiempoReal: [
    {
      id: "ALT-9084",
      hora: "18:14",
      distrito: "D-6",
      colegio: "U.E. Marcelo Quiroga Santa Cruz",
      origen: "Brigada QR #142 (Padre de Familia)",
      descripcion: "Apertura ilegal de local de expendio de alcohol a 95m de puerta principal.",
      estado: "DESPACHADO",
      hashBlockchain: "0x8f9c2a...e41b90"
    },
    {
      id: "ALT-9083",
      hora: "14:05",
      distrito: "D-4",
      colegio: "U.E. Juan Capriles",
      origen: "Telemetría Qhantawi IA",
      descripcion: "Pérdida de enlace en 3 cámaras perimetrales. Solicitud de patrullaje preventivo.",
      estado: "EN RUTA",
      hashBlockchain: "0x3d71b4...99c20a"
    },
    {
      id: "ALT-9082",
      hora: "12:32",
      distrito: "D-3",
      colegio: "U.E. Simón Bolívar",
      origen: "Botón Pánico Dirección",
      descripcion: "Vehículo sospechoso merodeando corredor seguro. Verificado por Móvil 03.",
      estado: "RESUELTO (5 min)",
      hashBlockchain: "0x71a0e8...44f12d"
    }
  ]
};
