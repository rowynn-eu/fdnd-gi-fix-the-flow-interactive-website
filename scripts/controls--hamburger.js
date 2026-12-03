const menuNav = document.querySelector("nav")
const menuClick = document.querySelector("#mobileMenu")

// Menu Button met Arrow Function!
// https://www.w3schools.com/js/js_arrow_function.asp
menuClick.addEventListener("click", () => menuNav.classList.toggle("is-open"));


/* menuClick.addEventListener("click", openMenu)

function openMenu() {
    menuNav.classList.toggle("is-open")
} */


// if (menuNav.classList.contains("is-open")) {
//     console.log("is-open true")
// } else {
//     console.log("is-open false")
// }