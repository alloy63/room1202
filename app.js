const projects = [
  {
    id: 'project-01',
    title: 'Проект 01',
    images: [
      'проект 01/Снимок экрана 2026-12-23 184027.png',
      'проект 01/Снимок экрана 2026-12-23 184112.png',
      'проект 01/Снимок экрана 2026-12-23 184150.png',
      'проект 01/Снимок экрана 2026-12-23 184332.png'
    ]
  },
  {
    id: 'project-02',
    title: 'Проект 02',
    images: [
      'проект 02/Снимок экрана 2026-12-23 184630.png',
      'проект 02/Снимок экрана 2026-12-23 184711.png',
      'проект 02/Снимок экрана 2026-12-23 184741.png',
      'проект 02/Снимок экрана 2026-12-23 184824.png'
    ]
  },
  {
    id: 'project-03',
    title: 'Проект 03',
    images: [
      'проект 03/Снимок экрана 2026-12-23 185123.png',
      'проект 03/Снимок экрана 2026-12-23 185147.png',
      'проект 03/Снимок экрана 2026-12-23 185205.png',
      'проект 03/Снимок экрана 2026-12-23 185412.png',
      'проект 03/Снимок экрана 2026-12-23 185437.png',
      'проект 03/Снимок экрана 2026-12-23 185501.png'
    ]
  },
  {
    id: 'project-04',
    title: 'Проект 04',
    images: [
      'проект 04/Снимок экрана 2026-12-23 185615.png',
      'проект 04/Снимок экрана 2026-12-23 185642.png',
      'проект 04/Снимок экрана 2026-12-23 185728.png',
      'проект 04/Снимок экрана 2026-12-23 185757.png',
      'проект 04/Снимок экрана 2026-12-23 185823.png'
    ]
  }
];

const employees = [
  { name: 'Максим Ковалев', image: 'сотрудники/Максим Ковалев.jpg' },
  { name: 'Ксения Орлова', image: 'сотрудники/Ксения Орлова.jpg' },
  { name: 'Алина Морозова', image: 'сотрудники/Алина Морозова.jpg' }
];

const localAsset = (path) => encodeURI(path).replace(/#/g, '%23').replace(/\?/g, '%3F');
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

document.querySelectorAll('[data-local-src]').forEach((image) => {
  image.src = localAsset(image.dataset.localSrc);
});
document.querySelectorAll('[data-local-background]').forEach((element) => {
  const image = `url("${localAsset(element.dataset.localBackground)}")`;
  element.style.backgroundImage = element.classList.contains('statement-bg')
    ? `linear-gradient(rgba(31,30,27,.45),rgba(31,30,27,.45)),${image}`
    : image;
});

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if (menuButton && mobileMenu) {
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
}

function observeReveals(elements = document.querySelectorAll('.reveal')) {
  if (!('IntersectionObserver' in window)) {
    elements.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((item) => observer.observe(item));
}
observeReveals();

const projectGrid = document.querySelector('#project-grid');
if (projectGrid) {
  const cardClasses = ['project-large', 'project-small', 'project-small', 'project-wide'];
  projectGrid.innerHTML = projects.map((project, index) => {
    const title = escapeHtml(project.title);
    const image = localAsset(project.images[0]);
    return `<a class="project-card ${cardClasses[index]} reveal" href="project.html?id=${project.id}" aria-label="Открыть ${title}">
      <div class="project-image"><img src="${image}" alt="${title} — фотография 01" loading="lazy"><span class="project-arrow">↗</span></div>
      <div class="project-caption"><div><h3>${title}</h3><span>Галерея фотографий</span></div><span>0${index + 1} / 04</span></div>
    </a>`;
  }).join('');
  observeReveals(projectGrid.querySelectorAll('.reveal'));
}

const teamGrid = document.querySelector('#team-grid');
if (teamGrid) {
  teamGrid.innerHTML = employees.map((employee) => {
    const name = escapeHtml(employee.name);
    return `<article class="team-member reveal">
      <img src="${localAsset(employee.image)}" alt="${name}" loading="lazy">
      <div><h3>${name}</h3><span>Архитектор / Визуализатор</span></div>
    </article>`;
  }).join('');
  observeReveals(teamGrid.querySelectorAll('.reveal'));
}

const projectRoot = document.querySelector('#project-content');
if (projectRoot) {
  const requestedId = new URLSearchParams(location.search).get('id');
  const projectIndex = Math.max(0, projects.findIndex((project) => project.id === requestedId));
  const project = projects[projectIndex];
  const title = escapeHtml(project.title);
  document.title = `${project.title} — ROOM1202`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${project.title} — галерея фотографий архитектурной студии ROOM1202.`);

  const gallery = project.images.map((image, index) => `<button type="button" class="${index === 0 ? 'gallery-wide' : ''}" data-gallery-index="${index}" aria-label="Открыть фотографию ${index + 1}">
    <img src="${localAsset(image)}" alt="${title} — фотография ${String(index + 1).padStart(2, '0')}" loading="${index === 0 ? 'eager' : 'lazy'}">
  </button>`).join('');
  const nextProject = projects[(projectIndex + 1) % projects.length];
  projectRoot.innerHTML = `
    <section class="project-hero"><img src="${localAsset(project.images[0])}" alt="${title} — фотография 01"><div class="project-hero-copy"><a class="project-back" href="index.html#projects">← Все проекты</a><span class="eyebrow light">ГАЛЕРЕЯ ROOM1202 · 0${projectIndex + 1} / 04</span><h1>${title}</h1></div></section>
    <section class="project-info section-pad"><h2>Архитектура,<br>собранная в деталях.</h2><div><p>Фотографии проекта из локального архива ROOM1202.</p><div class="project-facts"><div><b>${project.images.length}</b><span>Фотографий</span></div></div></div></section>
    <section class="gallery section-pad" aria-label="Галерея фотографий ${title}">${gallery}</section>
    <section class="project-next"><span>СЛЕДУЮЩИЙ ПРОЕКТ</span><a href="project.html?id=${nextProject.id}">${escapeHtml(nextProject.title)} ↗</a></section>`;

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
  const galleryImages = [...projectRoot.querySelectorAll('.gallery img')];
  let activeImageIndex = 0;
  const showImage = (index) => {
    activeImageIndex = (index + galleryImages.length) % galleryImages.length;
    const image = galleryImages[activeImageIndex];
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = `${String(activeImageIndex + 1).padStart(2, '0')} / ${String(galleryImages.length).padStart(2, '0')} — ${project.title}`;
  };
  projectRoot.querySelectorAll('.gallery button').forEach((button) => button.addEventListener('click', () => {
    if (!lightbox) return;
    showImage(Number(button.dataset.galleryIndex));
    lightbox.showModal();
  }));
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => showImage(activeImageIndex - 1));
  lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => showImage(activeImageIndex + 1));
  lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  document.addEventListener('keydown', (event) => {
    if (!lightbox?.open) return;
    if (event.key === 'ArrowLeft') showImage(activeImageIndex - 1);
    if (event.key === 'ArrowRight') showImage(activeImageIndex + 1);
  });
}
