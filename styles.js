let tasca1 = localStorage.getItem("tasca1") || "";
let tasca2 = localStorage.getItem("tasca2") || "";

function afegirTasca(nomTasca) {
    if (!tasca1) {
        tasca1 = nomTasca;
        localStorage.setItem("tasca1", tasca1);
    } else if (!tasca2) {
        tasca2 = nomTasca;
        localStorage.setItem("tasca2", tasca2);
    }
    llistarTasques();
}

function llistarTasques() {
    let resultat = "";

    if (tasca1 && tasca2) {
        resultat = "1. " + tasca1 + " --- 2. " + tasca2;
    } else if (tasca1) {
        resultat = "1. " + tasca1;
    } else if (tasca2) {
        resultat = "2. " + tasca2;
    } else {
        alert("No hi ha tasques");
    }

    document.getElementById("llistatTasques").value = resultat;
}

function resetejarTasques() {
    localStorage.removeItem("tasca1");
    localStorage.removeItem("tasca2");
    llistarTasques();
}