// Geschreven door Krijn Hoetmer tijdens de les, Woensdag 25 nov

const searchInput = document.querySelector("#searchInput");
const iconButtons = document.querySelectorAll("#overzicht li");

searchInput.closest('search').hidden = false;

searchInput.addEventListener('input', function(ev) {
    let searchText = this.value.toLowerCase();
    searchText = searchText.replace(' ', '');

    iconButtons.forEach(function(button) {
        button.hidden = !button.textContent.trim().toLowerCase().includes(searchText);
    })
})
// ********************************************************
// Knoppen worden eerst opgezocht, daarna wordt de DOM gewijzigd.