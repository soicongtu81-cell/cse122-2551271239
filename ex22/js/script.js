const themeToggle = document.querySelector(".theme-toggle");
const themeStatus = document.querySelector(".theme-status");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  document.body.classList.toggle("toi", isDark);
  themeToggle.setAttribute("aria-checked", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Tắt chế độ tối" : "Bật chế độ tối"
  );
  themeStatus.textContent = isDark
    ? "Đang sử dụng chế độ tối"
    : "Đang sử dụng chế độ sáng";
}

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
});

setTheme(false);
