// const matKnapp = document.getElementById("btn-mat");
// const matMeny = document.getElementById("mat-meny");

// matKnapp.addEventListener("click", function () {
//     matMeny.classList.toggle("åpen");
// });

// const drikkeKnapp = document.getElementById("btn-drikke");
// const drikkeMeny = document.getElementById("drikke-meny");

// drikkeKnapp.addEventListener("click", function () {
//     drikkeMeny.classList.toggle("åpen");
// });

// const dessertKnapp = document.getElementById("btn-dessert");
// const dessertMeny = document.getElementById("dessert-meny");

// dessertKnapp.addEventListener("click", function () {
//     dessertMeny.classList.toggle("åpen");
// });

const menuButtons = document.querySelectorAll(".menu-toggle");

menuButtons.forEach(button => {
    button.addEventListener("click", () => {
        const panelId = button.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
    });
});