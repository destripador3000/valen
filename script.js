const passwordCorrecta = "19/10/2025"; 

const canciones = [
    "cancion1.mp3",
    "cancion2.mp3",
    "cancion3.mp3"
];

let indice = 0;
let musicaIniciada = false;

const audio = document.getElementById("musica");

function iniciarMusica() {
    if (!musicaIniciada) {
        audio.src = canciones[indice];
        audio.play();
        musicaIniciada = true;
        document.getElementById("btnMusica").innerText = "💖 Nuestra música está sonando...";
    }
}

audio.addEventListener("ended", function() {
    indice = (indice + 1) % canciones.length;
    audio.src = canciones[indice];
    audio.play();
});

function verificar() {
    const input = document.getElementById("password").value;

    if (input === passwordCorrecta) {
        document.getElementById("modal").style.display = "block";
    } else {
        alert("Esa no es nuestra fecha ❤️");
    }
}

function cerrar() {
    document.getElementById("modal").style.display = "none";
}
