(() => {
  const carousel = document.getElementById('carousel');
  const slides = carousel.querySelectorAll('.item');
  const dots = carousel.querySelectorAll('.slide-dot');
  const play = carousel.querySelector('.slide-play');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !reducedMotion.matches;
  let timer;

  function show(index) {
    slides[current].classList.remove('active');
    dots[current].removeAttribute('aria-current');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].setAttribute('aria-current', 'true');
  }

  function schedule() {
    clearInterval(timer);
    play.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    play.classList.toggle('paused', !playing);
    if (playing && !document.hidden && !carousel.matches(':hover')) {
      timer = setInterval(() => show(current + 1), 4000);
    }
  }

  function select(index) {
    playing = false;
    schedule();
    show(index);
  }

  carousel.querySelector('.left').addEventListener('click', () => select(current - 1));
  carousel.querySelector('.right').addEventListener('click', () => select(current + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => select(index)));
  play.addEventListener('click', () => {
    playing = !playing;
    schedule();
  });
  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') select(current - 1);
    if (event.key === 'ArrowRight') select(current + 1);
  });
  carousel.addEventListener('mouseenter', schedule);
  carousel.addEventListener('mouseleave', schedule);
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) select(current);
  });
  schedule();
})();
