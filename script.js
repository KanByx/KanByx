const revealElements = document.querySelectorAll(".reveal");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
const emptyState = document.querySelector(".empty-state");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealElements.forEach((element) => revealObserver.observe(element));

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;

    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");

    cards.forEach((card) => {
      const shouldShow = category === "all" || card.dataset.category === category;
      card.classList.toggle("hidden", !shouldShow);
    });

    if (emptyState) {
      const hasVisibleCard = Array.from(cards).some((card) => !card.classList.contains("hidden"));
      emptyState.classList.toggle("visible", !hasVisibleCard);
    }
  });
});
