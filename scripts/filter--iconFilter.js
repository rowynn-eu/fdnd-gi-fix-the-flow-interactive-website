
const buttonFilterPanel = document.querySelector("#toggleFilterPanel");
const filterPanel = document.querySelector(".extra-filter-panel");
const variantInput = document.querySelector("input[name='radio-variant']");

// Tip van krijn: Progressive Enhancement
buttonFilterPanel.closest('label').hidden = false;

buttonFilterPanel.addEventListener("click", () => filterPanel.classList.toggle("is-hidden"));
