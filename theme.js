let previousTheme = localStorage.getItem("theme") || "light";

// Tema, sayfa çizilmeden mümkün olduğunca erken uygulanır.
(function () {
  const isDark = localStorage.getItem("theme") === "dark";

  document.documentElement.classList.toggle("dark", isDark);

  if (sessionStorage.getItem("shilller-mode") === "true") {
    document.documentElement.classList.add("shilller-mode");
    document.documentElement.classList.add("dark");
  }
})();

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");

  document.body.classList.toggle("dark", isDark);

  localStorage.setItem("theme", isDark ? "dark" : "light");
}

document.addEventListener("DOMContentLoaded", function () {
  const isDark = document.documentElement.classList.contains("dark");

  document.body.classList.toggle("dark", isDark);

  const toggle = document.getElementById("themeToggle");
  if (toggle) toggle.checked = isDark;
});

function setShilllerMode(enabled) {
  if (enabled) {
    previousTheme = localStorage.getItem("theme") || "light";

    document.documentElement.classList.add("shilller-mode");
    document.documentElement.classList.add("dark");
    document.body.classList.add("dark");

    const toggle = document.getElementById("themeToggle");
    if (toggle) toggle.checked = true;
  } else {
    document.documentElement.classList.remove("shilller-mode");

    const isDark = previousTheme === "dark";

    document.documentElement.classList.toggle("dark", isDark);
    document.body.classList.toggle("dark", isDark);

    const toggle = document.getElementById("themeToggle");
    if (toggle) toggle.checked = isDark;
  }

  sessionStorage.setItem("shilller-mode", enabled);
}

/* ÖZEL GÜN TEMALARI */
(function () {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  let activeSpecialClass = null;

  // Cadılar Bayramı: 10 Ekim - 31 Ekim
  if ((month === 9 && day >= 15) || (month === 10 && day <= 15)) {
    activeSpecialClass = "halloween-mode";
  }
  // Yeni Yıl: 15 Aralık - 15 Ocak
  else if ((month === 11 && day >= 15) || (month === 0 && day <= 15)) {
    activeSpecialClass = "newyear-mode";
  }

  if (activeSpecialClass) {
    document.documentElement.classList.add(activeSpecialClass);
    document.documentElement.classList.remove("shilller-mode");
    sessionStorage.setItem("shilller-mode", "false");

    window.setShilllerMode = function () {
      console.log("Özel tema aktifken Shilller Mode açılamaz!");
    };

    document.addEventListener("DOMContentLoaded", function () {
      document
        .querySelectorAll("#themeToggle, .theme-switch, .theme-btn")
        .forEach((btn) => {
          btn.style.pointerEvents = "none";
          btn.style.opacity = "0.3";

          if (btn.type === "checkbox") {
            btn.checked = false;
          }
        });
    });
  }
})();

/* Yılbaşı kar teması */

// YENİ YIL GÖRSELLİ KAR TANELERİ

(function () {
  const snowImage = "/images/kartanesi.webp";

  function createSnowflake() {
    if (!document.documentElement.classList.contains("newyear-mode")) return;

    const snow = document.createElement("img");

    snow.src = snowImage;
    snow.className = "newyear-snowflake";

    const size = Math.random() * 12 + 12;

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.width = size + "px";
    snow.style.height = size + "px";
    snow.style.animationDuration = Math.random() * 5 + 7 + "s";

    document.body.appendChild(snow);

    snow.addEventListener("animationend", () => snow.remove());
  }

  setInterval(() => {
    createSnowflake();
  }, 750);
})();
