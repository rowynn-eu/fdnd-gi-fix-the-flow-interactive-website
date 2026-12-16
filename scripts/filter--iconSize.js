
const pixelInput = document.querySelector("#pixelInput");
const pixelContent = document.querySelector("#pixelContent");
const iconSVGs = document.querySelectorAll("#overzicht li button svg");

pixelInput.addEventListener("input", pixelHandler);

pixelContent.textContent = "("+pixelInput.value+"px)";

function pixelHandler(event) {
    const v = event.target.value
    pixelContent.textContent = "("+v+"px)";
    iconSVGs.forEach(svg => {
        svg.style.width = v + "px";
        svg.style.height = v + "px"
    })
}