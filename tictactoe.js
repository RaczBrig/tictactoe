const mezok = document.querySelectorAll(".mezo");
const allapot = document.querySelector("h2");
const ujGomb = document.querySelector("#uj");

const nyerok = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let jatekos = "X";
let vege = false;

for (let i = 0; i < mezok.length; i++) {
    mezok[i].addEventListener("click", function () {
        if (vege || mezok[i].textContent !== "") {
            return;
        }

        mezok[i].textContent = jatekos;

        if (jatekos === "X") {
            mezok[i].style.color = "blue";
        } else {
            mezok[i].style.color = "red";
        }

        for (let j = 0; j < nyerok.length; j++) {
            const a = nyerok[j][0];
            const b = nyerok[j][1];
            const c = nyerok[j][2];

            if (
                mezok[a].textContent !== "" &&
                mezok[a].textContent === mezok[b].textContent &&
                mezok[a].textContent === mezok[c].textContent
            ) {
                allapot.textContent = " A " + jatekos + " játékos nyert!";
                vege = true;
                return;
            }
        }

        let teleVan = true;
        for (let i = 0; i < mezok.length; i++) {
            if (mezok[i].textContent === "") {
                teleVan = false;
            }
        }

        if (teleVan) {
            allapot.textContent = "Döntetlen!";
            vege = true;
            return;
        }

        if (jatekos === "X") {
            jatekos = "O";
        } else {
            jatekos = "X";
        }

        allapot.textContent = " A " + jatekos + " játékos következik!";
    });
}

ujGomb.addEventListener("click", function () {
    for (let i = 0; i < mezok.length; i++) {
        mezok[i].textContent = "";
        mezok[i].style.color = "";
    }
    jatekos = "X";
    vege = false;
    allapot.textContent = "A X játékos következik!";
});