document.addEventListener('DOMContentLoaded', () => {
    const block = document.getElementById('question-block');
    const questionMark = document.getElementById('question-mark');
    const mushroom = document.getElementById('mushroom');
    const details = document.getElementById('details');

    // Usamos 'click' porque los navegadores modernos mapean el touch a click automáticamente
    block.addEventListener('click', () => {
        if (!block.classList.contains('hit')) {
            block.classList.add('hit');
            questionMark.style.display = 'none';

            mushroom.classList.add('reveal');

            setTimeout(() => {
                details.classList.remove('hidden');
                // Un pequeño delay para que la transición CSS se note
                setTimeout(() => {
                    details.classList.add('show');
                }, 10);
            }, 300);
        }
    });
});

const coinSound = document.getElementById('coin-sound');
coinSound.play();