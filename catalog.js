(function () {
  var PRODUCTS = [
    { sku: "RBZ-CH-01", name: "Chomba Piqué Escolar 220g", type: "bordado", moq: 30, unitUsd: 6.9 },
    { sku: "RBZ-RE-02", name: "Remera Algodón Peinado 24/1", type: "estampa", moq: 30, unitUsd: 4.5 },
    { sku: "RBZ-BU-03", name: "Buzo Frisado Colegial", type: "bordado", moq: 20, unitUsd: 12.8 },
    { sku: "RBZ-CA-04", name: "Campera Egresados Sublimada", type: "estampa", moq: 20, unitUsd: 18.5 }
  ];

  var catalogEl = document.getElementById("catalog");
  var skuSel = document.getElementById("quote-sku");
  var qtyEl = document.getElementById("quote-qty");
  var summaryEl = document.getElementById("quote-summary");

  PRODUCTS.forEach(function (p) {
    var opt = document.createElement("option");
    opt.value = p.sku;
    opt.textContent = p.name;
    skuSel.appendChild(opt);
  });

  function renderCatalog(filter) {
    catalogEl.innerHTML = "";
    PRODUCTS.filter(function (p) {
      return filter === "all" || p.type === filter;
    }).forEach(function (p) {
      var div = document.createElement("article");
      div.className = "card";
      div.innerHTML = "<h3>" + p.name + "</h3><p>SKU: " + p.sku + " · Proceso: " + p.type + " · MOQ: " + p.moq + " u.</p>";
      catalogEl.appendChild(div);
    });
  }

  function updateQuote() {
    var item = PRODUCTS.find(function (p) { return p.sku === skuSel.value; }) || PRODUCTS[0];
    var qty = Math.max(item.moq, Number(qtyEl.value) || item.moq);
    var total = (qty * item.unitUsd).toFixed(2);
    summaryEl.textContent = item.name + " x " + qty + " u. — Estimado ref.: USD " + total;
  }

  document.querySelectorAll(".filters button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filters button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderCatalog(btn.getAttribute("data-filter"));
    });
  });

  skuSel.addEventListener("change", updateQuote);
  qtyEl.addEventListener("input", updateQuote);
  renderCatalog("all");
  updateQuote();
})();
