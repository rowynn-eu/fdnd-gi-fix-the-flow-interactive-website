// Geschreven door Krijn Hoetmer tijdens de les, Woensdag 25 nov

// Stap 1. Definieer de zoek element
const searchInput = document.querySelector("#searchInput");

// Stap 2. Definieer de buttons met de iconen
const iconButtons = document.querySelectorAll("#iconenOverzicht li");

searchInput.addEventListener('input', function(ev) {
    let searchText = this.value.toLowerCase();
    searchText = searchText.replace(' ', '');

    iconButtons.forEach(function(button) {
        button.hidden = !button.textContent.trim().toLowerCase().includes(searchText);
    })
})

searchInput.closest('search').hidden = false;

// ********************************************************
