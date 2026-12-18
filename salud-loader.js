/**
 * CONECTOR AUTOMÁTICO SALUD PÚBLICA 4.0
 * Sincroniza Salud con el selector GAMEA / GAMLP sin alterar app.js
 * Copyright 2027. By TechRep SRL. All rights reserved.
 */
window.addEventListener("DOMContentLoaded", function () {
  if (typeof renderHealthModule === "function") {
    renderHealthModule("GAMEA");
  }
  const selector = document.getElementById("muni-selector");
  if (selector) {
    selector.addEventListener("change", function () {
      if (typeof renderHealthModule === "function") {
        renderHealthModule(this.value);
      }
    });
  }
});
