(() => {
  const track = document.querySelector(".events__track");
  const pages = document.querySelector(".events__pagination-pages");
  const previous = document.querySelector(".events__pagination-btn--previous");
  const next = document.querySelector(".events__pagination-btn--next");
  let stops = [];
  let active = 0;

  function goTo(index) {
    track.scrollTo({ left: stops[index] });
  }

  function update() {
    active = stops.reduce((closest, offset, index) =>
      Math.abs(track.scrollLeft - offset) < Math.abs(track.scrollLeft - stops[closest])
        ? index : closest, 0);
    Array.from(pages.children).forEach((button, index) => {
      button.setAttribute("aria-current", String(index === active));
    });
    previous.disabled = active === 0;
    next.disabled = active === stops.length - 1;
  }

  function measure() {
    const perPage = Number(getComputedStyle(track).getPropertyValue("--per-page"));
    const end = track.scrollWidth - track.clientWidth;
    stops = [];
    for (let i = 0; i < track.children.length; i += perPage) {
      stops.push(Math.min(track.children[i].offsetLeft, end));
    }
    if (pages.children.length !== stops.length) {
      pages.replaceChildren(...stops.map((_, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-label", `Страница ${index + 1} из ${stops.length}`);
        button.addEventListener("click", () => goTo(index));
        return button;
      }));
    }
    update();
  }

  previous.addEventListener("click", () => goTo(active - 1));
  next.addEventListener("click", () => goTo(active + 1));
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(measure).observe(track);
  measure();
})();
