// IF input[value=regular'] is NOT checked, then select .icons-0regular, and set display:none.


// Alles krijgt hidden

// 1. Zoek de variant knop waar je een selectie kan maken voor een bepaalde waarde

// 2. 

// ********************************************************

const buttonFilterPanel = document.querySelector("#toggleFilterPanel");
const filterPanel = document.querySelector(".filter-panel");
const variantInput = document.querySelector("input[name='radio-variant']");

buttonFilterPanel.addEventListener("click", () => filterPanel.classList.toggle("is-hidden")); 

// Progressive Enhancement

buttonFilterPanel.closest('label').hidden = false;