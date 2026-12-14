const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const countElement = document.querySelector("#count");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    // Change active button
    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    // Get selected category
    const selectedFilter = button.dataset.filter;

    let visibleCount = 0;

    productCards.forEach(card => {
      const category = card.dataset.category;

      const shouldShow =
        selectedFilter === "all" ||
        category === selectedFilter;

      card.classList.remove("showing");

      if (shouldShow) {
        card.classList.remove("hidden");
        void card.offsetWidth;
        card.classList.add("showing");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    // Update product count
    countElement.textContent = visibleCount;

  });
});