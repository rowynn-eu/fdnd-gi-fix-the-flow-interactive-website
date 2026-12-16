// MARK: Update Filters
const filters = document.querySelectorAll('.filter');

filters.forEach(filter => filter.addEventListener('change', filterHandler))

function filterHandler(event) {
    const filter = event.currentTarget;
    const checkboxes = filter.querySelectorAll("input");
    const allesBox = checkboxes[0];

    if (event.target === allesBox) {
    for (const checkbox of checkboxes) {
        checkbox.checked = false;
        console.log("test")
    }
    allesBox.checked = true;
    } else {
    allesBox.checked = false;
    }

  if (filter.querySelector("input:checked") === null) {
    allesBox.checked = true;
  }
}