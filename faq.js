document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const selected = question.parentElement;

    document.querySelectorAll(".faq-item").forEach((item) => {
      if (item !== selected) {
        item.classList.remove("active");
      }
    });

    selected.classList.toggle("active");
  });
});
