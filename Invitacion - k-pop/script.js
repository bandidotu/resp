let currentResponse = '';

// Al cargar la página, revisar si ya confirmó antes
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('asistenciaConfirmada')) {
        showAlreadyConfirmed();
    }
});

function nextPage(pageNumber) {
    // Quitar clase activa de todas las páginas
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Activar la página seleccionada
    document.getElementById(`p${pageNumber}`).classList.add('active');
}

function showForm(choice) {
    currentResponse = choice;
    document.querySelector('.initial-choice').classList.add('hidden');
    document.getElementById('confirm-form').classList.remove('hidden');
    
    const label = document.getElementById('form-label');
    if (choice === 'si') {
        label.innerText = "¿A nombre de qué familia o persona anotamos asistencia?";
    } else {
        label.innerText = "¿A nombre de quién notificamos que no podrán asistir?";
    }
}

function sendConfirmation() {
    const nameInput = document.getElementById('guest-name');
    
    if (nameInput.value.trim() === "") {
        alert("Por favor, ingresa un nombre.");
        return;
    }

    // SIMULACIÓN DE ENVÍO DE CORREO
    // Nota: El envío de correos real desde JS puro requiere servicios como EmailJS
    console.log(`Enviando correo: El invitado ${nameInput.value} respondió: ${currentResponse}`);

    // Guardar en localStorage para bloquear
    localStorage.setItem('asistenciaConfirmada', nameInput.value);

    displayFinalSuccess();
}

function displayFinalSuccess() {
    document.getElementById('status-container').classList.add('hidden');
    const finalSection = document.getElementById('final-message');
    const msg = document.getElementById('thank-you-msg');
    
    finalSection.classList.remove('hidden');
    
    if (currentResponse === 'si') {
        msg.innerHTML = "✨ ¡CONFIRMACIÓN EXITOSA! ✨<br>Te esperamos para brillar.";
    } else {
        msg.innerHTML = "¡MENSAJE ENVIADO!<br>Te extrañaremos en el evento.";
    }
}

function showAlreadyConfirmed() {
    // Si ya confirmó, lo mandamos directo a la última página con el mensaje
    nextPage(6);
    document.getElementById('status-container').classList.add('hidden');
    document.getElementById('final-message').classList.remove('hidden');
    document.getElementById('thank-you-msg').innerText = "Ya has enviado tu respuesta. ¡Gracias!";
    document.getElementById('last-back').style.display = 'none';
}