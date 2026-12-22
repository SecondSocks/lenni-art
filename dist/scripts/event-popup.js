(() => {
  const popup = document.querySelector("#event-popup");
  const form = popup.querySelector("form");
  const { day, month, year, date, format, visitors, name, surname, phone, email, message } = form.elements;
  const calendar = popup.querySelector(".event-popup__calendar");
  const toggle = popup.querySelector(".event-popup__calendar-toggle");
  const heading = popup.querySelector(".event-popup__calendar-month");
  const days = popup.querySelector("[data-calendar-days]");
  const status = popup.querySelector(".event-popup__status");
  const monthFormat = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });
  const dateFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" });
  let shown = new Date();
  shown.setDate(1);

  function showCalendar(open) {
    calendar.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрыть календарь" : "Открыть календарь");
  }

  function syncDate() {
    day.setCustomValidity("");
    date.value = "";
    if (!day.value || !month.value || year.value.length !== 4) return;
    const value = new Date(0);
    value.setFullYear(Number(year.value), Number(month.value) - 1, Number(day.value));
    if (Number(year.value) === 0 || value.getMonth() !== Number(month.value) - 1 || value.getDate() !== Number(day.value)) {
      day.setCustomValidity("Проверьте дату проведения.");
      return;
    }
    date.value = [day.value.padStart(2, "0"), month.value.padStart(2, "0"), year.value].join(".");
  }

  function renderCalendar() {
    heading.textContent = monthFormat.format(shown);
    days.replaceChildren();
    const offset = (shown.getDay() + 6) % 7;
    for (let i = 0; i < offset; i++) days.append(document.createElement("span"));
    const monthEnd = new Date(shown);
    monthEnd.setMonth(shown.getMonth() + 1, 0);
    const count = monthEnd.getDate();
    for (let i = 1; i <= count; i++) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = i;
      const currentDay = new Date(shown);
      currentDay.setDate(i);
      button.setAttribute("aria-label", dateFormat.format(currentDay));
      button.addEventListener("click", () => {
        day.value = String(i).padStart(2, "0");
        month.value = String(shown.getMonth() + 1).padStart(2, "0");
        year.value = String(shown.getFullYear()).padStart(4, "0");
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
  popup.addEventListener("cancel", (event) => {
    if (!calendar.hidden) {
      event.preventDefault();
      showCalendar(false);
      toggle.focus();
    }
  });
  toggle.addEventListener("click", () => {
    if (!calendar.hidden) {
      showCalendar(false);
      return;
    }
    if (date.value) shown.setFullYear(Number(year.value), Number(month.value) - 1, 1);
    renderCalendar();
    showCalendar(true);
  });
  for (const [direction, step] of [["prev", -1], ["next", 1]]) {
    popup.querySelector(`.event-popup__calendar-${direction}`).addEventListener("click", () => {
      shown.setMonth(shown.getMonth() + step);
      renderCalendar();
    });
  }
  for (const field of [day, month, year]) field.addEventListener("input", syncDate);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    syncDate();
    if (!form.reportValidity()) return;

    const selectedFormat = Array.from(format).find((option) => option.checked);
    const body = [
      `Формат мероприятия: ${selectedFormat.labels[0].textContent.trim()}`,
      `Количество посетителей: ${visitors.selectedOptions[0].textContent.trim()}`,
      `Дата проведения: ${date.value}`,
      `Имя и фамилия: ${name.value.trim()} ${surname.value.trim()}`,
      `Телефон: ${phone.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Пожелания: ${message.value.trim()}`,
    ].join("\r\n");
    const subject = encodeURIComponent("Заявка на проведение мероприятия");

    status.hidden = false;
    status.textContent = "Отправьте подготовленное письмо из почтового приложения на idat@tusur.ru.";
    window.location.href = `mailto:idat@tusur.ru?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
})();
