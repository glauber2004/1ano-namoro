// Contador de dias dinâmico a partir da data de início do namoro
// 👉 Troque a data abaixo pela data real de vocês
const startDate = new Date('2025-06-20T00:00:00');
const today = new Date();
const diffDays = Math.max(1, Math.floor((today - startDate) / (1000 * 60 * 60 * 24)));
const counterEl = document.getElementById('dayCount');

// Animação de contagem subindo até o número de dias
let current = 0;
const target = diffDays;
const duration = 1400;
const startTime = performance.now() + 450;

function animateCount(now) {
  if (now < startTime) {
    requestAnimationFrame(animateCount);
    return;
  }
  const elapsed = now - startTime;
  const progress = Math.min(elapsed / duration, 1);
  const eased = 1 - Math.pow(1 - progress, 3);
  current = Math.floor(eased * target);
  counterEl.textContent = current;
  if (progress < 1) {
    requestAnimationFrame(animateCount);
  } else {
    counterEl.textContent = target;
  }
}
requestAnimationFrame(animateCount);

// Animação de revelar elementos conforme a rolagem da página
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// ---------- Carrossel de fotos ----------
const track = document.getElementById('carouselTrack');
const slides = track ? Array.from(track.querySelectorAll('.carousel-slide')) : [];
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;
let autoplayTimer = null;
const AUTOPLAY_DELAY = 4000;

// Cria os indicadores (dots) dinamicamente, um para cada foto
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
  dot.setAttribute('aria-label', 'Ir para foto ' + (i + 1));
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.carousel-dot')) : [];

function goToSlide(index) {
  slides[currentSlide].classList.remove('is-active');
  dots[currentSlide]?.classList.remove('is-active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('is-active');
  dots[currentSlide]?.classList.add('is-active');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoplay() {
  stopAutoplay();
  autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
}
function stopAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
}

if (slides.length > 0) {
  nextBtn?.addEventListener('click', () => { nextSlide(); startAutoplay(); });
  prevBtn?.addEventListener('click', () => { prevSlide(); startAutoplay(); });

  // Pausa o autoplay quando o usuário passa o mouse, retoma quando sai
  const carouselEl = document.getElementById('carousel');
  carouselEl?.addEventListener('mouseenter', stopAutoplay);
  carouselEl?.addEventListener('mouseleave', startAutoplay);

  // Suporte a arrastar/deslizar no celular (swipe)
  let touchStartX = 0;
  carouselEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoplay();
  }, { passive: true });
  carouselEl?.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? nextSlide() : prevSlide();
    }
    startAutoplay();
  }, { passive: true });

  startAutoplay();
}
