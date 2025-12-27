const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

const observerOptions = {
  root: null,
  rootMargin: '-120px 0px -60% 0px', // accounts for sticky navbar
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));






// CAROUSEL
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.review');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;
const visibleCards = 3;
const totalMoves = slides.length - visibleCards;

function updateCarousel() {
  track.style.transform = `translateX(-${index * (100 / visibleCards)}%)`;
}

nextBtn.addEventListener('click', () => {
  if (index < totalMoves) {
    index++;
    updateCarousel();
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    updateCarousel();
  }
});

