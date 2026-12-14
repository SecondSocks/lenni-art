(() => {
  const popup = document.querySelector("#event-popup");
  const form = popup.querySelector("form");
  const { day, month, year, date } = form.elements;
  const calendar = popup.querySelector(".event-popup__calendar");
  const toggle = popup.querySelector(".event-popup__calendar-toggle");
  const heading = popup.querySelector(".event-popup__calendar-month");
  const days = popup.querySelector("[data-calendar-days]");
  const monthFormat = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });
  let shown = new Date();
  shown.setDate(1);

  function showCalendar(open) {
    calendar.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }

  function syncDate() {
    day.setCustomValidity("");
    date.value = "";
    if (!day.value || !month.value || year.value.length !== 4) return;
    const value = new Date(Number(year.value), Number(month.value) - 1, Number(day.value));
    if (value.getMonth() !== Number(month.value) - 1 || value.getDate() !== Number(day.value)) {
      day.setCustomValidity("Проверьте дату проведения.");
      return;
    }
    date.value = [day.value.padStart(2, "0"), month.value.padStart(2, "0"), year.value.slice(-2)].join(".");
  }

  function renderCalendar() {
    heading.textContent = monthFormat.format(shown);
    days.replaceChildren();
    const offset = (shown.getDay() + 6) % 7;
    for (let i = 0; i < offset; i++) days.append(document.createElement("span"));
    const count = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= count; i++) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = i;
      button.addEventListener("click", () => {
        day.value = String(i).padStart(2, "0");
        month.value = String(shown.getMonth() + 1).padStart(2, "0");
        year.value = shown.getFullYear();
        syncDate();
        showCalendar(false);
        toggle.focus();
      });
      days.append(button);
    }
  }

  document.querySelectorAll("[data-popup-open]").forEach(button => {
    button.addEventListener("click", () => {
      popup.showModal();
      popup.scrollTop = 0;
      popup.querySelector("h2").focus({ preventScroll: true });
    });
  });
  popup.querySelectorAll("[data-popup-close]").forEach(button => {
    button.addEventListener("click", () => popup.close());
  });
  popup.addEventListener("close", () => showCalendar(false));
  toggle.addEventListener("click", () => {
    if (date.value) shown = new Date(Number(year.value), Number(month.value) - 1, 1);
    renderCalendar();
    showCalendar(calendar.hidden);
  });
  for (const [direction, step] of [["prev", -1], ["next", 1]]) {
    popup.querySelector(`.event-popup__calendar-${direction}`).addEventListener("click", () => {
      shown.setMonth(shown.getMonth() + step);
      renderCalendar();
    });
  }
  for (const field of [day, month, year]) field.addEventListener("input", syncDate);
  form.addEventListener("submit", event => event.preventDefault());
})();
