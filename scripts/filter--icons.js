
const buttonFilterPanel = document.querySelector("#toggleFilterPanel");
const filterPanel = document.querySelector(".filter-panel");
const variantInput = document.querySelector("input[name='radio-variant']");

// Tip van krijn: Progressive Enhancement
buttonFilterPanel.closest('label').hidden = false;

buttonFilterPanel.addEventListener("click", () => filterPanel.classList.toggle("is-hidden"));

// MARK: Update Filters
const filters = document.querySelectorAll('.filter');

filters.forEach(filter => filter.addEventListener('change', filterHandler))

function filterHandler(event) {
    filter = event.currentTarget;
    const checkboxes = filter.querySelectorAll("input");
    const allesBox = checkboxes[0];

    if (event.target === allSelectedCheckbox) {
    for (const checkbox of checkboxes) {
        checkbox.checked = false;
    }
    allesBox.checked = true;
    } else {
    allesBox.checked = false;
    }

  if (filter.querySelector("input:checked") === null) {
    allesBox.checked = true;
  }
}
