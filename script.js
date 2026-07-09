const revealButton = document.getElementById('reveal-button');
const birthdayNote = document.getElementById('birthday-note');
const confettiContainer = document.getElementById('confetti-container');
const heartContainer = document.getElementById('heart-container');
const musicButton = document.getElementById('music-button');
const birthdayAudio = document.getElementById('birthday-audio');
const slides = Array.from(document.querySelectorAll('.slide'));
const prevSlide = document.getElementById('prev-slide');
const nextSlide = document.getElementById('next-slide');
const quizForm = document.getElementById('quiz-form');
const quizResult = document.getElementById('quiz-result');
const revealSurprise = document.getElementById('reveal-surprise');
const surpriseContent = document.getElementById('surprise-content');
let currentSlide = 0;

if (revealButton && birthdayNote) {
  revealButton.addEventListener('click', () => {
    birthdayNote.classList.add('visible');
    revealButton.textContent = 'You are the birthday star!';
    revealButton.disabled = true;
    birthdayNote.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function setAudioButtonState() {
  if (!musicButton || !birthdayAudio) return;
  const isPlaying = !birthdayAudio.paused;
  const icon = isPlaying ? '🔊' : '🔈';
  const label = isPlaying ? 'Stop music' : 'Play music';
  musicButton.innerHTML = `<span class="audio-icon">${icon}</span>`;
  musicButton.setAttribute('aria-label', label);
  musicButton.title = label;
}

if (musicButton && birthdayAudio) {
  const togglePlayback = () => {
    if (birthdayAudio.paused) {
      birthdayAudio.play().catch(() => {
        setAudioButtonState();
      });
    } else {
      birthdayAudio.pause();
    }
  };

  const updateAudioState = () => {
    setAudioButtonState();
  };

  musicButton.addEventListener('click', togglePlayback);
  birthdayAudio.addEventListener('play', updateAudioState);
  birthdayAudio.addEventListener('pause', updateAudioState);
  birthdayAudio.addEventListener('ended', updateAudioState);

  const attemptAutoplay = () => {
    birthdayAudio.play().then(() => {
      setAudioButtonState();
      if (musicButton) musicButton.classList.remove('needs-interaction');
    }).catch(() => {
      // Autoplay blocked by browser policy — wait for user gesture
      setAudioButtonState();
      const resumeOnInteraction = () => {
        birthdayAudio.play().then(() => {
          setAudioButtonState();
          if (musicButton) musicButton.classList.remove('needs-interaction');
        }).catch(() => {
          setAudioButtonState();
        });
      };

      document.addEventListener('pointerdown', resumeOnInteraction, { once: true });
      document.addEventListener('keydown', resumeOnInteraction, { once: true });
      if (musicButton) musicButton.classList.add('needs-interaction');
    });
  };

  if (document.readyState !== 'loading') {
    attemptAutoplay();
  } else {
    document.addEventListener('DOMContentLoaded', attemptAutoplay);
  }
}

if (quizForm && quizResult) {
  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = new FormData(quizForm);
    // correct answers for q1..q10
    const correct = ['c', 'a', 'a', 'b', 'a', 'c', 'a', 'b', 'c', 'a'];
    let score = 0;
    for (let i = 0; i < correct.length; i += 1) {
      const userAnswer = answers.get(`q${i + 1}`);
      if (userAnswer === correct[i]) score += 1;
    }

    const percent = Math.round((score / correct.length) * 100);
    let message = '';
    if (score === correct.length) {
      message = "Perfect! You know every little thing.";
    } else if (percent >= 80) {
      message = 'Amazing — you remember us well!';
    } else if (percent >= 60) {
      message = 'Great job — you got most of them!';
    } else if (percent >= 40) {
      message = 'Nice try — a few more memories to unlock.';
    } else {
      message = 'Sweet effort — every answer is a reason to celebrate.';
    }

    quizResult.innerHTML = `<strong>You scored ${score}/${correct.length} (${percent}%)</strong><br>${message}`;
    quizResult.classList.add('visible');
  });
}

if (revealSurprise && surpriseContent) {
  revealSurprise.addEventListener('click', () => {
    surpriseContent.classList.add('visible');
    revealSurprise.disabled = true;
    revealSurprise.textContent = 'Surprise unlocked';
  });
}

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === currentSlide);
  });
}

if (prevSlide) {
  prevSlide.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });
}

if (nextSlide) {
  nextSlide.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });
}

function createHeart() {
  if (!heartContainer) return;
  const heart = document.createElement('div');
  heart.classList.add('heart');
  const size = Math.random() * 16 + 10;
  const left = Math.random() * 100;
  const delay = Math.random() * 1.5;
  const duration = Math.random() * 3 + 4;

  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.left = `${left}vw`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.animationDelay = `${delay}s`;
  heart.style.opacity = 0;

  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, (duration + delay) * 1000 + 1000);
}

function createConfettiPiece() {
  if (!confettiContainer) return;
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');

  const size = Math.random() * 12 + 6;
  const left = Math.random() * 100;
  const delay = Math.random() * -4;
  const duration = Math.random() * 3 + 4;
  const colors = ['#ff87c7', '#ffd0f0', '#8ad6ff', '#ffd475', '#cfa6ff'];
  const rotation = Math.random() * 360;

  confetti.style.width = `${size}px`;
  confetti.style.height = `${size * 1.3}px`;
  confetti.style.left = `${left}vw`;
  confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
  confetti.style.transform = `rotate(${rotation}deg)`;
  confetti.style.animationDuration = `${duration}s`;
  confetti.style.animationDelay = `${delay}s`;

  confettiContainer.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, (duration + Math.abs(delay)) * 1000 + 2000);
}

function launchConfetti(count = 35) {
  for (let i = 0; i < count; i += 1) {
    setTimeout(createConfettiPiece, i * 120);
  }
}

showSlide(0);
launchConfetti(35);
setInterval(() => launchConfetti(18), 4500);
setInterval(createHeart, 1400);
