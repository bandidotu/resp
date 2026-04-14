const pergamino = document.getElementById("pergamino");
const btnToggle = document.getElementById("btnToggle");
const btnRSVP = document.getElementById("btnRSVP");
const mensaje = document.getElementById("mensajeConfirmacion");

// Abrir / cerrar pergamino
btnToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePergamino();
});

pergamino.addEventListener("click", () => {
    togglePergamino();
});

function togglePergamino() {
    pergamino.classList.toggle("abierto");

    if (pergamino.classList.contains("abierto")) {
        btnToggle.textContent = "Cerrar Invitación";
    } else {
        btnToggle.textContent = "Abrir Invitación";
    }
}

// RSVP
btnRSVP.addEventListener("click", () => {
    mensaje.textContent = "✅ ¡Gracias por confirmar tu asistencia!";
});