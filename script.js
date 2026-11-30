// ================================
// 1. CUENTA REGRESIVA AL EVENTO
// ================================
const EVENT_DATE = new Date("2026-12-05T20:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = EVENT_DATE - now;

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const statusEl = document.getElementById("countdown-status");

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    statusEl.textContent = "🎉 ¡Hoy es la gran graduación de Mael! 🎉";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
  statusEl.textContent = "¡Cuenta regresiva para celebrar juntos!";
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ================================
// 2. CONFETI FESTIVO (AZUL Y AMARILLO)
// ================================
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let confettiPieces = [];
let animationId = null;

const CONFETTI_COLORS = ["#facc15", "#fde047", "#1d4ed8", "#3b82f6", "#ffffff", "#f59e0b"];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 110) {
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.4 - 10,
      w: Math.random() * 10 + 6,
      h: Math.random() * 6 + 4,
      vx: (Math.random() - 0.5) * 3.5,
      vy: Math.random() * 3.5 + 2.2,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.16,
      alpha: 1,
    });
  }

  if (!animationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces = confettiPieces.filter((p) => p.y < canvas.height + 30 && p.alpha > 0.05);

  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spin;
    if (p.y > canvas.height * 0.8) {
      p.alpha -= 0.025;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }

  if (confettiPieces.length > 0) {
    animationId = requestAnimationFrame(animateConfetti);
  } else {
    animationId = null;
  }
}

document.getElementById("confetti-btn").addEventListener("click", () => launchConfetti(130));

// ================================
// 3. MÚSICA DE FONDO (musica.mpeg)
// ================================
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicLabel = document.getElementById("music-label");

const player = {
  start() {
    bgMusic.volume = 0.7;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => updateMusicUI(true))
        .catch(() => updateMusicUI(false));
    } else {
      updateMusicUI(true);
    }
  },
  stop() {
    bgMusic.pause();
    updateMusicUI(false);
  },
  toggle() {
    if (bgMusic.paused) {
      this.start();
    } else {
      this.stop();
    }
  },
};

function updateMusicUI(playing) {
  musicBtn.classList.toggle("playing", playing);
  musicBtn.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "Música: On" : "Música: Off";
}

musicBtn.addEventListener("click", () => player.toggle());

// ================================
// 4. PANTALLA DE BIENVENIDA
// ================================
const welcomeOverlay = document.getElementById("welcome-overlay");
const openBtn = document.getElementById("open-invitation-btn");

openBtn.addEventListener("click", () => {
  welcomeOverlay.classList.add("hidden");
  player.start();
  launchConfetti(140);
});

// ================================
// 5. GALERÍA LIGHTBOX
// ================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".polaroid").forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImg.src = card.dataset.src;
    lightboxImg.alt = card.dataset.caption;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});
