// SSS PANELİNİ AÇ / KAPAT

const faqToggle = document.getElementById("faq-toggle");
const faqPanel = document.getElementById("faq-panel");

faqToggle.addEventListener("click", () => {
  const isOpen = !faqPanel.hidden;

  faqPanel.hidden = isOpen;
  faqToggle.classList.toggle("active", !isOpen);

  faqToggle.setAttribute("aria-expanded", String(!isOpen));

  faqToggle.innerHTML = isOpen
    ? '<i class="bi bi-chat-square-text"></i> Soruları Görüntüle <i class="bi bi-chevron-down faq-toggle-icon"></i>'
    : '<i class="bi bi-chat-square-text"></i> SSS Bölümünü Kapat <i class="bi bi-chevron-down faq-toggle-icon"></i>';
});

// KATEGORİ DEĞİŞTİRME

const categoryButtons = document.querySelectorAll(".faq-category");
const categoryContents = document.querySelectorAll(".faq-category-content");

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    categoryButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    categoryContents.forEach((content) => {
      const isSelected = content.dataset.categoryContent === selectedCategory;

      content.classList.toggle("active", isSelected);
    });
  });
});

// SORULARI AÇ / KAPAT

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
