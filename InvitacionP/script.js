/* ═══════════════════════════════════════════
   script.js — Invitación XV Años Liliana
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────
     1. PARTÍCULAS FLOTANTES
  ───────────────────────────────────── */
  const particlesContainer = document.getElementById('particles');

  function createParticles() {
    const colors = [
      'rgba(122,145,120,0.5)',   // sage
      'rgba(201,169,110,0.4)',   // gold
      'rgba(176,154,122,0.35)',  // brown light
      'rgba(168,191,166,0.4)',   // sage light
      'rgba(232,213,163,0.45)',  // gold light
    ];
    const count = window.innerWidth < 480 ? 14 : 22;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 6 + 3;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const dur = Math.random() * 10 + 8;
      const delay = Math.random() * 12;
      const opacity = Math.random() * 0.35 + 0.15;

      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        background: ${color};
        --dur: ${dur}s;
        --delay: ${delay}s;
        --op: ${opacity};
        animation-delay: ${delay}s;
      `;
      particlesContainer.appendChild(p);
    }
  }

  createParticles();


  /* ─────────────────────────────────────
     2. ANIMACIÓN DEL SOBRE
  ───────────────────────────────────── */
  const envelope   = document.getElementById('envelope');
  const envSeal    = document.getElementById('envSeal');
  const envFlap    = document.getElementById('envFlap');
  const envLetter  = document.getElementById('envLetter');
  const envHint    = document.getElementById('envHint');

  let isOpening = false;

  function openEnvelope() {
    if (isOpening) return;
    isOpening = true;

    // 1. Añadir clase 'opening' → solapa se abre + sello desaparece
    envelope.classList.add('opening');

    // 2. Cambiar hint
    envHint.style.opacity = '0';
    envHint.style.transition = 'opacity 0.4s ease';

    // 3. Mostrar carta subiendo (después de que la solapa inicie)
    setTimeout(() => {
      envelope.classList.add('letter-visible');
    }, 500);

    // 4. Añadir clase 'open' para mantener estado
    setTimeout(() => {
      envelope.classList.add('open');
      envelope.classList.remove('opening');
    }, 900);

    // 5. Transición a la invitación
    setTimeout(() => {
      showInvitation();
    }, 1600);
  }

  // Click en el sello O en el sobre completo
  envSeal.addEventListener('click', openEnvelope);
  envelope.addEventListener('click', openEnvelope);


  /* ─────────────────────────────────────
     3. MOSTRAR PANTALLA INVITACIÓN
  ───────────────────────────────────── */
  const screenEnvelope   = document.getElementById('screen-envelope');
  const screenInvitation = document.getElementById('screen-invitation');

 
function showInvitation() {
  screenEnvelope.style.transition = 'opacity 0.5s ease';
  screenEnvelope.style.opacity = '0';

  setTimeout(() => {
    screenEnvelope.classList.add('hidden');
    screenEnvelope.style.display = 'none'; // <--- Lo eliminamos del flujo

    screenInvitation.classList.remove('hidden');
    window.scrollTo(0, 0);

    startCountdown();
    initScrollReveal();
  }, 500);
}

  /* ─────────────────────────────────────
     4. BOTÓN VOLVER AL SOBRE
  ───────────────────────────────────── */
  const btnBack = document.getElementById('btnBack');

  btnBack.addEventListener('click', () => {
    screenInvitation.style.transition = 'opacity 0.5s ease';
    screenInvitation.style.opacity = '0';

    setTimeout(() => {
      screenInvitation.classList.add('hidden');
      screenInvitation.style.opacity = '';
      screenInvitation.style.transition = '';

      // reset sobre
      envelope.classList.remove('open', 'opening', 'letter-visible');
      envHint.style.opacity = '';
      envHint.style.transition = '';
      isOpening = false;

      screenEnvelope.style.opacity = '0';
      screenEnvelope.classList.remove('hidden');

      setTimeout(() => {
        screenEnvelope.style.transition = 'opacity 0.5s ease';
        screenEnvelope.style.opacity = '1';
      }, 50);

      setTimeout(() => {
        screenEnvelope.style.transition = '';
      }, 600);

      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 500);
  });


  /* ─────────────────────────────────────
     5. CUENTA REGRESIVA
  ───────────────────────────────────── */
  const EVENT_DATE = new Date('2026-07-18T19:00:00');
  let countdownInterval = null;

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function updateCountdown() {
    const now  = new Date();
    const diff = EVENT_DATE - now;

    if (diff <= 0) {
      ['days', 'hours', 'mins', 'secs'].forEach(id => {
        const el = document.getElementById('cd-' + id);
        if (el) el.textContent = '00';
      });
      clearInterval(countdownInterval);
      return;
    }

    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000) / 60000);
    const secs  = Math.floor((diff % 60000) / 1000);

    const vals = { days, hours, mins, secs };

    Object.entries(vals).forEach(([key, val]) => {
      const el = document.getElementById('cd-' + key);
      if (!el) return;
      const newVal = pad(val);
      if (el.textContent !== newVal) {
        el.textContent = newVal;
        // pequeño tick en segundos
        if (key === 'secs') {
          el.classList.add('tick');
          setTimeout(() => el.classList.remove('tick'), 200);
        }
      }
    });
  }

  function startCountdown() {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }


  /* ─────────────────────────────────────
     6. SCROLL REVEAL (pantalla 2)
  ───────────────────────────────────── */
  let revealObserver = null;

  function initScrollReveal() {
    const reveals = screenInvitation.querySelectorAll('.reveal');

    // reset por si ya estaban visibles antes
    reveals.forEach(el => {
      el.classList.remove('visible');
    });

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // pequeño delay escalonado según índice
          const delay = parseInt(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el, i) => {
      el.dataset.delay = (i % 3) * 80; // escalonar de a 3
      revealObserver.observe(el);
    });
  }


  /* ─────────────────────────────────────
     7. FORMULARIO RSVP
  ───────────────────────────────────── */
  const rsvpForm    = document.getElementById('rsvpForm');
  const rsvpSuccess = document.getElementById('rsvpSuccess');

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // animación de salida del form
    rsvpForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    rsvpForm.style.opacity = '0';
    rsvpForm.style.transform = 'translateY(-8px)';

    setTimeout(() => {
      rsvpForm.style.display = 'none';
      rsvpSuccess.style.display = 'block';
      rsvpSuccess.style.opacity = '0';
      rsvpSuccess.style.transform = 'translateY(8px)';

      setTimeout(() => {
        rsvpSuccess.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        rsvpSuccess.style.opacity = '1';
        rsvpSuccess.style.transform = 'translateY(0)';
      }, 30);
    }, 400);
  });

});