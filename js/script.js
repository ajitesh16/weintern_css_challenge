// Reveal sections as they enter the viewport; keep content visible without JS.
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const demoButton = document.querySelector('#demo-button');
const demoFeedback = document.querySelector('#demo-feedback');

if (demoButton && demoFeedback) {
  demoButton.addEventListener('click', () => {
    demoFeedback.textContent = 'Nice! Button interaction is working.';
    demoButton.classList.add('button-clicked');
    window.setTimeout(() => demoButton.classList.remove('button-clicked'), 250);
  });
}
