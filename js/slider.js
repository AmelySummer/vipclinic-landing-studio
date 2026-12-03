window.addEventListener("load", () => {
  const sliderLists = document.querySelectorAll(".slider-list");

  sliderLists.forEach(list => {
    const firstItem = list.firstElementChild;
    const sliderContainer = list.parentElement.querySelector(".slider-container");

    if (!firstItem || !sliderContainer) return;

    sliderContainer.insertAdjacentHTML("beforeend", `
      <button class="slider-arrow left"></button>
      <button class="slider-arrow right"></button>
    `);

    const backBtn = sliderContainer.querySelector(".slider-arrow.left");
    const nextBtn = sliderContainer.querySelector(".slider-arrow.right");

    function updateControls() {
      sliderContainer.style.top = `${-firstItem.offsetHeight / 2}px`;
      const fits = list.scrollWidth <= list.clientWidth;
      backBtn.hidden = fits;
      nextBtn.hidden = fits;
    }

    function slideWidth() {
      const marginRight = parseFloat(getComputedStyle(firstItem).marginRight) || 0;
      return firstItem.offsetWidth + marginRight;
    }

    backBtn.addEventListener("click", () => {
      const left = list.scrollLeft === 0 ? list.scrollWidth : -slideWidth();
      list.scrollBy({ left, behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
      const atEnd = Math.ceil(list.scrollLeft) + list.clientWidth >= list.scrollWidth;
      list.scrollBy({ left: atEnd ? -list.scrollWidth : slideWidth(), behavior: "smooth" });
    });

    updateControls();
    const resizeObserver = new ResizeObserver(updateControls);
    resizeObserver.observe(list);
    resizeObserver.observe(firstItem);
  });
});
