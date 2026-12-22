(() => {
  const track = document.querySelector(".events__track");
  const controls = document.querySelector(".events__pagination");
  if (!track || !window.Swiper) return;

  controls.hidden = false;
  new Swiper(track, {
    slidesPerView: 1,
    slidesPerGroup: 1,
    spaceBetween: 20,
    breakpoints: {
      601: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 30 },
      769: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: "4.35%" },
    },
    speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300,
    navigation: {
      prevEl: controls.querySelector(".events__pagination-btn--previous"),
      nextEl: controls.querySelector(".events__pagination-btn--next"),
      addIcons: false,
    },
    pagination: {
      el: controls.querySelector(".events__pagination-pages"),
      bulletElement: "button",
      clickable: true,
    },
    a11y: {
      prevSlideMessage: "Предыдущая страница",
      nextSlideMessage: "Следующая страница",
      paginationBulletMessage: "Перейти на страницу {{index}}",
      slideLabelMessage: "{{index}} из {{slidesLength}}",
    },
  });
})();
