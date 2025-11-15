const menuButton = document.querySelectorAll(".menu-button");
const screenOverlay = document.querySelector(".screen-overlay");
const themeButton = document.querySelector(".theme-button i");

if(localStorage.getItem("darkMode") === "enable") {
  document.body.classList.add("dark-mode");
  themeButton.classList.replace("uil-moon", "uil-sun");
} else {
  themeButton.classList.replace("uil-sun", "uil-moon");
}

// toggle dark mode
themeButton.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", isDarkMode ? "enable" : "disable")
    themeButton.classList.toggle("uil-sun", isDarkMode);
    themeButton.classList.toggle("uil-moon", !isDarkMode);
  });

// toggle sidebar for menu button
menuButton.forEach(button => {
  button.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-hidden");
  })
});

// toggle sidebar for screen overlay
screenOverlay.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-hidden");
  })


if (window.innerWidth >= 768) {
  document.body.classList.remove("sidebar-hidden");
}