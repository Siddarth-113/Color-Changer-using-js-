const button = document.getElementById("Button");

button.addEventListener("click", function () {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const randomcolor = `rgb(${r}, ${g}, ${b})`;

document.body.style.backgroundColor = randomcolor;

});