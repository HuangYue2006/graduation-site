const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function loadPhotos() {
  const count = 14;
  for (let i = 1; i <= count; i++) {
    const item = document.createElement('div');
    item.className = 'item';
    const img = document.createElement('img');
    const num = String(i).padStart(2, '0');
    img.src = `image/${num}.jpg`;
    img.alt = '';
    img.loading = 'lazy';
    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(img.src));
    gallery.appendChild(item);
  }
}

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

function createConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#ff6b9d','#a29bfe','#fdcb6e','#55efc4','#fd79a8','#74b9ff','#e17055','#00cec9'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 5;
    const left = Math.random() * 100;
    const duration = Math.random() * 3 + 3;
    const delay = Math.random() * 5;
    const shape = Math.random() > 0.5 ? '50%' : '0';
    piece.style.cssText = `
      left:${left}%;
      width:${size}px;height:${size}px;
      background:${color};
      border-radius:${shape};
      animation-duration:${duration}s;
      animation-delay:${delay}s;
    `;
    container.appendChild(piece);
  }
}

createConfetti();
loadPhotos();
