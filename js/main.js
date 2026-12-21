document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".header__toggleBtn");
  const mask = document.getElementById("mask");

  // ハンバーガーボタンをクリックした時
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("open");
    });
  }

  // 暗い背景（マスク）をクリックした時
  if (mask) {
    mask.addEventListener("click", () => {
      document.body.classList.remove("open");
    });
  }
});