const matKnapp = document.getElementById("btn-mat");
const matMeny = document.getElementById("mat-meny");

matKnapp.addEventListener("click", function () {
    matMeny.classList.toggle("åpen");
});

const drikkeKnapp = document.getElementById("btn-drikke");
const drikkeMeny = document.getElementById("drikke-meny");

drikkeKnapp.addEventListener("click", function () {
    drikkeMeny.classList.toggle("åpen");
});

const dessertKnapp = document.getElementById("btn-dessert");
const dessertMeny = document.getElementById("dessert-meny");

dessertKnapp.addEventListener("click", function () {
    dessertMeny.classList.toggle("åpen");
});