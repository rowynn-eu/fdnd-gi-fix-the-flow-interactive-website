// IF input[value=regular'] is NOT checked, then select .icons-0regular, and set display:none.


// Alles krijgt hidden

// 1. Zoek de variant knop waar je een selectie kan maken voor een bepaalde waarde

// 2. 

// ********************************************************

// 1. variables voor de buttons en panelen
const buttonFilterPanel = document.querySelector("#toggleFilterPanel");
const filterPanel = document.querySelector(".filter-panel");
const variantInput = document.querySelector("input[name='radio-variant']");

// 2. listener | 3. arrow function toggle '.is-hidden'.
buttonFilterPanel.addEventListener("click", () => filterPanel.classList.toggle("is-hidden")); 

// Progressive Enhancement, als JS aan is, dan haal hidden weg bij de filterpanel zelf.
buttonFilterPanel.closest('label').hidden = false;