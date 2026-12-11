const dialog = document.querySelector('#photo-lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
const lightboxCaption = document.querySelector('#lightbox-caption');
const prevBtn = document.querySelector('[data-lightbox-prev]');
const nextBtn = document.querySelector('[data-lightbox-next]');
const closeBtn = document.querySelector('[data-lightbox-close]');

const figures = Array.from(document.querySelectorAll('.fiche-cover, .gallery-item'));

if (dialog && lightboxImg && lightboxCaption && figures.length > 0) {
  let currentIndex = 0;
  let lastTrigger = null;

  const showPhoto = (index) => {
    currentIndex = (index + figures.length) % figures.length;
    const figure = figures[currentIndex];
    const img = figure.querySelector('img');
    const caption = figure.querySelector('figcaption');

    if (!img) return;

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;

    if (caption && caption.textContent.trim() !== '') {
      lightboxCaption.textContent = caption.textContent.trim();
      lightboxCaption.hidden = false;
    } else {
      lightboxCaption.textContent = '';
      lightboxCaption.hidden = true;
    }
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger;
    showPhoto(index);
    dialog.showModal();
  };

  const closeLightbox = () => {
    dialog.close();
    if (lastTrigger) {
      lastTrigger.focus({ preventScroll: true });
    }
  };

  figures.forEach((figure, index) => {
    const img = figure.querySelector('img');
    if (!img) return;

    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Agrandir la photo : ${img.alt}`);

    img.addEventListener('click', () => openLightbox(index, img));
    img.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index, img);
      }
    });
  });

  prevBtn?.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showPhoto(currentIndex + 1));
  closeBtn?.addEventListener('click', closeLightbox);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
  });
}