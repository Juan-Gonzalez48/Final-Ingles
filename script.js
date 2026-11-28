const slides = document.querySelectorAll('.slide');
const progress = document.getElementById('progress');
const counter = document.getElementById('slide-counter');
const notesText = document.getElementById('notes-text');
let current = 0;

function updateSlide() {
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === current);
  });
  progress.style.width = `${((current + 1) / slides.length) * 100}%`;
  counter.textContent = `${current + 1} / ${slides.length}`;
  notesText.textContent = slides[current].getAttribute('data-notes');
}

function nextSlide() {
  if (current < slides.length - 1) {
    current++;
    updateSlide();
  }
}

function prevSlide() {
  if (current > 0) {
    current--;
    updateSlide();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

function toggleNotes() {
  const panel = document.getElementById('notes-panel');
  const btn = document.getElementById('notes-btn');
  panel.classList.toggle('visible');
  btn.classList.toggle('active');
  btn.textContent = panel.classList.contains('visible') ? '🙈 Hide Script Notes' : '👁 Show Script Notes';
}

// 3-minute countdown timer
let timeLeft = 180;
let timerInterval = null;

function renderTimer() {
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  document.getElementById('timer').textContent = `${mins}:${secs}`;
}

function toggleTimer() {
  const btn = document.getElementById('timer-btn');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = 'Resume';
  } else {
    btn.textContent = 'Pause';
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        renderTimer();
      } else {
        clearInterval(timerInterval);
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = 180;
  renderTimer();
  document.getElementById('timer-btn').textContent = 'Start';
}

// Inicializar la primera diapositiva
updateSlide();
