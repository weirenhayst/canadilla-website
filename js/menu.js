// Mobile menu: opens and closes the navigation on small screens
// Find the menu button and the navigation links on the page
const menuButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");
// When the button is clicked, open or close the menu
menuButton.addEventListener("click", function () {
  // toggle() adds the "open" class if missing, removes it if present, and returns true/false
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});