console.log("Página carregada com sucesso");

var button = document.getElementById("change-background");
var clickCount = 0; // Contador de cliques

button.addEventListener("click", changeBackground);

function changeBackground() {
    clickCount++;

    switch (clickCount % 4) {
        case 1: // 1º clique
            document.body.style.backgroundColor = "white";
            document.body.style.color = "black";
            break;
        case 2: // 2º clique
            document.body.style.backgroundColor = "darkblue";
            document.body.style.color = "white";
            break;
        case 3: // 3º clique
            document.body.style.backgroundColor = "#f5f5dc"; // volta à cor original
            document.body.style.color = "black"; // herda estilo original
            break;
        case 0: // 4º clique
            document.body.style.backgroundColor = "black";
            document.body.style.color = "white";
            break;
    }
}
