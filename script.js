function scrollToSection() {
  document.querySelector('.letters').scrollIntoView({
    behavior: 'smooth'
  });
}

function openLetter(el) {
  let p = el.querySelector('p');
  p.style.display = 'block';
}

// Countdown
const weddingDate = new Date("April 28, 2026 00:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = weddingDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("timer").innerHTML =
    `${days} Days ${hours} Hours ${minutes} Minutes ❤️`;

}, 1000);