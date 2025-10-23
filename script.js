const themeSwitch = document.getElementById("themeSwitch");
const body = document.body;

// Load saved theme
if (
  localStorage.getItem("theme") === "dark" ||
  (!localStorage.getItem("theme") &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  body.classList.add("dark");
  themeSwitch.checked = true;
}

// Toggle mode
themeSwitch.addEventListener("change", () => {
  const isDark = themeSwitch.checked;
  body.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
