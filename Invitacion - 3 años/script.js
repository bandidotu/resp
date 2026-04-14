// Configuración de EmailJS
(function() {
    emailjs.init("TU_CLAVE_PUBLICA_AQUI");
})();

const magicForm = document.getElementById('magic-form');
const btn = document.getElementById('submit-btn');
const responseMsg = document.getElementById('response-msg');

// Efecto sutil de movimiento de la tarjeta según el mouse
document.addEventListener('mousemove', (e) => {
    const card = document.querySelector('.main-card');
    const x = (window.innerWidth / 2 - e.pageX) / 30;
    const y = (window.innerHeight / 2 - e.pageY) / 30;
    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

magicForm.addEventListener('submit', function(event) {
    event.preventDefault();

    btn.innerHTML = '✨ Enviando magia...';
    btn.disabled = true;

    const params = {
        guest_name: document.getElementById('guest_name').value,
        attendance: document.getElementById('attendance').value,
        to_email: "tu-correo@gmail.com" // Opcional, según tu template
    };

    // Reemplaza con tus IDs reales de EmailJS
    emailjs.send('service_id', 'template_id', params)
        .then(() => {
            btn.style.display = 'none';
            responseMsg.classList.remove('hidden');
            responseMsg.innerHTML = `<h3>¡Recibido!</h3><p>Tus polvos de hadas han llegado a nuestro jardín.</p>`;
            responseMsg.style.color = "#9c27b0";
            
            // Animación extra de éxito
            confettiEffect();
        }, (err) => {
            alert("Hubo un problema con la magia, intenta de nuevo.");
            btn.disabled = false;
            btn.innerHTML = 'Reintentar';
        });
});

function confettiEffect() {
    // Aquí puedes añadir una librería de confeti si gustas
    console.log("¡Magia enviada!");
}