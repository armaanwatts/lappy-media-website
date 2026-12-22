document.body.classList.add('loader-active');
window.setTimeout(() => {
  document.body.classList.remove('loader-active');
  document.querySelector('.page-loader')?.classList.add('is-finished');
}, 1800);

const revealItems = document.querySelectorAll('.service-card, .work-card, .process-step, .about-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => {
  item.classList.add('reveal');
  observer.observe(item);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
