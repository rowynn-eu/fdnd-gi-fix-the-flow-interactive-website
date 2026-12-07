const menuNav = document.querySelector("nav")
const menuButton = document.querySelector("#mobileMenu")

menuButton.addEventListener("click", toggleMenu);

menuButton.addEventListener("keydown", keyToggleMenu)

function toggleMenu() {
    menuNav.classList.toggle("is-open")
}

function keyToggleMenu(event) {
    if (event.key === "Escape")
    {toggleMenu()}
}