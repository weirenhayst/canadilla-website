// Mobile menu: opens and closes the navigation on small screens
const menuButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
  // toggle() adds the "open" class if missing, removes it if present, and returns true/false
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});