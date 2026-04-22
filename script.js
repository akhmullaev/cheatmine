document.addEventListener("DOMContentLoaded", () => {
  // ====== Cabinet ======
  const cabinetBtn = document.querySelector(".cabinet-btn"); // пункт меню Cabinet
  const cabinet = document.querySelector(".cabinet");
  const closeBtn = cabinet ? cabinet.querySelector(".close-btn") : null;

  if (cabinetBtn && cabinet) {
    cabinetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      cabinet.classList.toggle("open");
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      cabinet.classList.remove("open");
    });
  }

  // ====== Hero buttons ======
  const heroBtn = document.querySelector(".hero-btn");
  if (heroBtn) {
    heroBtn.addEventListener("click", () => {
      alert("Поиск рецептов запущен!");
    });
  }

  const emptyBtn = document.querySelector(".empty-btn");
  if (emptyBtn) {
    emptyBtn.addEventListener("click", () => {
      alert("Режим пустого холодильника включён 🥶");
    });
  }

  // ====== TopNav links ======
  document.querySelectorAll("header nav a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert(`Переход: ${link.innerText}`);
    });
  });

  // ====== Sidebar links ======
  document.querySelectorAll("aside nav a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert(`Меню: ${link.innerText}`);
    });
  });

  // ====== BottomNav buttons ======
  document.querySelectorAll("nav.md\\:hidden button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`Навигация: ${btn.innerText.trim()}`);
    });
  });

  // ====== Recipe cards (bookmark/favorite) ======
  document.querySelectorAll("button span.material-symbols-outlined").forEach(icon => {
    const btn = icon.closest("button");
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        alert(`Кнопка: ${icon.innerText}`);
      });
    }
  });

  // ====== Start Cooking ======
  const startBtn = document.querySelector("button span[data-icon='restaurant']")?.parentElement;
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      alert("Начинаем готовить!");
    });
  }

  // ====== Logout ======
  const logoutBtn = document.querySelector("a span[data-icon='logout']")?.closest("a");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Вы вышли из аккаунта.");
    });
  }
});
