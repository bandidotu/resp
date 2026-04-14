const card = document.getElementById('card');

// Abrir/Cerrar la invitación
card.addEventListener('click', () => {
    card.classList.toggle('open');
});

function confirmar() {
    alert("¡Gracias por confirmar! ¡Nos vemos en el reino!");
}

// Crear linternas flotantes dinámicamente
function createLanterns() {
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 20; i++) {
        const lantern = document.createElement('div');
        lantern.style.position = 'absolute';
        lantern.style.width = '10px';
        lantern.style.height = '15px';
        lantern.style.backgroundColor = '#ffd700';
        lantern.style.borderRadius = '5px';
        lantern.style.left = Math.random() * 100 + 'vw';
        lantern.style.top = Math.random() * 100 + 'vh';
        lantern.style.opacity = '0.6';
        lantern.style.boxShadow = '0 0 10px #fff';
        
        // Animación simple de subida
        lantern.animate([
            { transform: 'translateY(0)', opacity: 0.6 },
            { transform: 'translateY(-100vh)', opacity: 0 }
        ], {
            duration: Math.random() * 5000 + 5000,
            iterations: Infinity
        });
        
        starsContainer.appendChild(lantern);
    }
}

createLanterns();