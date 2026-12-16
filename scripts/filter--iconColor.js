const fillInput = document.querySelector("#fillInput");
const fillContent = document.querySelector("#fillContent");
const fillIcons = document.querySelectorAll("#overzicht li button svg path");
const darkMode = window.matchMedia("(prefers-color-scheme: dark");
let pickedColor = false;

// voor presentatie
const modalIcon = document.querySelector("#aanmelden-modal div svg path")

fillInput.addEventListener("input", colorHandler)
fillContent.textContent = fillInput.value

darkMode.addEventListener("change", setMode)

function colorHandler(event) {
    pickedColor = true
    const hexColor = event.target.value
    
    fillContent.textContent = hexColor

    fillIcons.forEach(path => {
        path.style.fill = hexColor
    });

    //voor presentatie
    modalIcon.style.fill = hexColor
}

function setMode() {
    if (pickedColor) return
    fillInput.value = darkMode.matches ? "#ffffff" : "#333333";
    fillContent.textContent = fillInput.value;
    console.log("Preferred mode detected and correct color applied")
}






