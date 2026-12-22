(() => {
  const container = document.querySelector("#contacts-map");
  if (!container || !window.L) return;

  const location = [56.454001, 84.978389];
  const address = "Томск, ул. Красноармейская, 146";
  const map = L.map(container, { scrollWheelZoom: false }).setView(location, 16);
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  });
  tiles.once("tileload", () => container.classList.add("contacts__map--loaded"));
  tiles.addTo(map);

  L.marker(location, { title: address, alt: address })
    .addTo(map)
    .bindPopup("LENNI<br>" + address + "<br>2 этаж, офис 206");

  const zoomIn = map.zoomControl.getContainer().querySelector(".leaflet-control-zoom-in");
  const zoomOut = map.zoomControl.getContainer().querySelector(".leaflet-control-zoom-out");
  zoomIn.title = "Приблизить карту";
  zoomIn.setAttribute("aria-label", zoomIn.title);
  zoomOut.title = "Отдалить карту";
  zoomOut.setAttribute("aria-label", zoomOut.title);
})();
