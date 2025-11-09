window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.style.background = window.scrollY > 100 ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.7)';
});


document.querySelector(".contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Your message has been sent successfully!");
});

// Apply fade-in animation on scroll
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.5,
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});