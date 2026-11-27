const parts = [
  { name: 'Washing Machine Inner Drum', category: 'Drums & tubs', image: 'inner-drum.png', description: 'Stainless steel washing machine drum with rear support assembly.' },
  { name: 'Washing Machine Pulsator', category: 'Pulsators', image: 'pulsator.png', description: 'Replacement wash plate for compatible top-loading washing machines.' },
  { name: 'Washing Machine Gearbox', category: 'Gearboxes', image: 'gearbox.png', description: 'Mechanical drive and transmission assembly for compatible washing machines.' },
  { name: 'Microwave Magnetron', category: 'Microwave parts', image: 'magnetron.png', description: 'Replacement microwave magnetron. Installation requires a qualified technician.' },
  { name: 'Front Load Drum Assembly', category: 'Drums & tubs', image: 'drum-assembly.png', description: 'Drum and tub assembly for compatible front-loading washing machines.' },
  { name: 'LG 7 kg Front Load Drum', category: 'Drums & tubs', image: 'lg-drum.png', description: 'Front-load drum marked LG 7 kg. Check the appliance model with our team before ordering.' },
  { name: 'Microwave Spare Parts', category: 'Microwave parts', image: 'microwave-parts.png', description: 'Microwave components including a capacitor, fuse and other replacement parts. Professional installation required.' }
];

const all = 'All parts';
const categories = [all, ...new Set(parts.map(part => part.category))];
const featuredCount = 4;
const grid = document.querySelector('#productsGrid');
const filters = document.querySelector('.filters');
const search = document.querySelector('#search');
const more = document.querySelector('#more');
const dialog = document.querySelector('#details');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const navLinks = [...nav.querySelectorAll('a')];
let category = all;
let expanded = false;

function icon(name) {
  return `<span class="icon icon-${name}" aria-hidden="true"></span>`;
}

function productCard(part, index) {
  return `<div class="product-slot" data-aos="card-in" style="--reveal-delay: ${(index % 4) * 75}ms">
    <button class="product" type="button" data-index="${parts.indexOf(part)}" aria-label="View details for ${part.name}">
    <span class="product-picture"><img src="assets/${part.image}" alt="" loading="lazy" decoding="async"></span>
    <span class="product-info"><span class="product-category">${part.category}</span><span class="product-title">${part.name}</span><span class="product-open">${icon('plus')}</span></span>
    </button>
  </div>`;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const matches = parts.filter(part => {
    const searchable = [part.name, part.category, part.description].join(' ').toLowerCase();
    return (category === all || part.category === category) && searchable.includes(query);
  });
  const visible = expanded || query || category !== all ? matches : matches.slice(0, featuredCount);
  grid.innerHTML = visible.map(productCard).join('');
  document.querySelector('#empty').hidden = matches.length > 0;
  more.hidden = visible.length === matches.length;
  document.querySelector('#results-status').textContent = `Showing ${visible.length} of ${matches.length} matching parts.`;
  window.AOS?.refreshHard();
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
}

function selectCategory(value) {
  category = value;
  expanded = true;
  search.value = '';
  render();
}

filters.innerHTML = categories.map(name =>
  `<button type="button" data-category="${name}">${name}</button>`
).join('');
const footCategories = document.querySelector('#foot-categories');
footCategories.innerHTML = categories.slice(1).map(name =>
  `<a href="#products" data-category="${name}">${name}</a>`
).join('');

for (const group of [filters, footCategories]) {
  group.addEventListener('click', event => {
    const item = event.target.closest('[data-category]');
    if (item) selectCategory(item.dataset.category);
  });
}
search.addEventListener('input', render);
more.addEventListener('click', () => {
  expanded = true;
  render();
  grid.querySelectorAll('.product')[featuredCount]?.focus({ preventScroll: true });
});
document.querySelector('#reset').addEventListener('click', () => {
  selectCategory(all);
  search.focus();
});

grid.addEventListener('click', event => {
  const button = event.target.closest('.product');
  if (!button) return;
  const part = parts[Number(button.dataset.index)];
  const photo = document.querySelector('#detail-photo');
  photo.src = 'assets/' + part.image;
  photo.alt = part.name;
  document.querySelector('#detail-title').textContent = part.name;
  document.querySelector('#detail-category').textContent = part.category;
  document.querySelector('#detail-description').textContent = part.description;
  const message = 'Hello, I would like to check the fit and availability of the ' + part.name + '.';
  document.querySelector('#enquire').href = 'https://wa.me/919730930929?text=' + encodeURIComponent(message);
  dialog.showModal();
});
const posterDialog = document.querySelector('#poster-dialog');
document.querySelector('#open-poster').addEventListener('click', () => posterDialog.showModal());

for (const modal of [dialog, posterDialog]) {
  modal.querySelector('.dialog-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const bounds = modal.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
  });
}

const viewer = document.querySelector('.viewer');
const film = document.querySelector('#appliance-film');
const films = [
  { title: 'Top-load washing machine', file: 'top-load' },
  { title: 'Front-load washing machine', file: 'front-load' },
  { title: 'Microwave oven', file: 'microwave' }
];
const viewTitle = document.querySelector('#view-title');
const viewNumber = document.querySelector('#view-number');
const fallback = document.querySelector('#film-fallback');
const fullScreen = document.querySelector('#film-expand');
const motionControl = document.querySelector('#motion-toggle');
const motionLabel = document.querySelector('#motion-label');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let activeView = 0;
let motionOverride = null;
let inView = true;
let playAttempt = 0;
let needsGesture = false;

function motionEnabled() {
  return motionOverride ?? !motionPreference.matches;
}

function updateMotionLabel() {
  const playing = motionEnabled() && !needsGesture;
  motionLabel.textContent = playing ? 'Pause motion' : 'Play motion';
  motionControl.classList.toggle('show-play', !playing);
}

function syncPlayback() {
  const attempt = ++playAttempt;
  if (!motionEnabled() || !inView || document.hidden) {
    film.pause();
    return;
  }
  film.play().then(() => {
    if (attempt === playAttempt) {
      needsGesture = false;
      updateMotionLabel();
    }
  }).catch(error => {
    if (attempt === playAttempt && error.name === 'NotAllowedError') {
      needsGesture = true;
      updateMotionLabel();
    }
  });
}

function syncMotion() {
  const enabled = motionEnabled();
  document.documentElement.classList.toggle('motion', enabled);
  document.documentElement.classList.toggle('motion-off', !enabled);
  updateMotionLabel();
  syncPlayback();
}

function changeView(step) {
  activeView = (activeView + step + films.length) % films.length;
  const { title, file } = films[activeView];
  film.pause();
  film.poster = 'assets/films/' + file + '-poster.png';
  film.src = 'assets/films/' + file + '.mp4';
  fallback.href = film.src;
  fallback.hidden = true;
  film.setAttribute('aria-label', title + ' disassembling and reassembling');
  viewTitle.textContent = title;
  viewNumber.textContent = String(activeView + 1).padStart(2, '0');
  syncPlayback();
}

document.querySelector('#prev-view').addEventListener('click', () => changeView(-1));
document.querySelector('#next-view').addEventListener('click', () => changeView(1));
film.addEventListener('ended', () => {
  if (film.ended) changeView(1);
});
film.addEventListener('error', () => {
  fallback.hidden = false;
});
motionControl.addEventListener('click', () => {
  document.documentElement.classList.add('intro-complete');
  motionOverride = !motionEnabled() || needsGesture;
  needsGesture = false;
  syncMotion();
});
motionPreference.addEventListener('change', () => {
  motionOverride = null;
  needsGesture = false;
  syncMotion();
});
document.addEventListener('visibilitychange', syncPlayback);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(viewer);
}

if (document.fullscreenEnabled || typeof film.webkitEnterFullscreen === 'function') {
  fullScreen.hidden = false;
  fullScreen.addEventListener('click', async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.fullscreenEnabled) await viewer.requestFullscreen();
    else film.webkitEnterFullscreen();
  });
  document.addEventListener('fullscreenchange', () => {
    const label = document.fullscreenElement === viewer ? 'Exit fullscreen' : 'View film fullscreen';
    fullScreen.setAttribute('aria-label', label);
    fullScreen.title = label;
  });
}

film.controls = false;
film.muted = true;
motionControl.hidden = false;
syncMotion();

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.innerHTML = icon(open ? 'close' : 'menu');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !event.composedPath().includes(menu)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !event.target.closest('.header')) setMenu(false);
});
matchMedia('(min-width: 64rem)').addEventListener('change', () => setMenu(false));

const sections = navLinks.map(link => document.querySelector(link.hash));
let pendingScroll = false;
function updateNavigation() {
  const threshold = document.querySelector('.header').offsetHeight + 32;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
  document.documentElement.style.setProperty('--reading-progress', progress);
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atPageEnd ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= threshold).pop() || sections[0];
  for (const link of navLinks) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  pendingScroll = false;
}
window.addEventListener('scroll', () => {
  if (!pendingScroll) {
    pendingScroll = true;
    requestAnimationFrame(updateNavigation);
  }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
document.querySelector('#year').textContent = new Date().getFullYear();
render();
updateNavigation();

if (window.AOS) {
  AOS.init({ once: false, offset: 36, disableMutationObserver: true });
  document.querySelector('.service-list').addEventListener('toggle', () => AOS.refresh(), true);
  document.fonts.ready.then(() => AOS.refresh());
}

const reviewTrack = document.querySelector('#client-reviews');
const reviewDots = document.querySelector('.review-dots');
const reviews = [...reviewTrack.children];
let reviewTimer;
let reviewVisible = false;
let hoveringReviews = false;

const reviewButtons = reviews.map((card, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Show review from ' + card.querySelector('strong').textContent);
  button.setAttribute('aria-controls', reviewTrack.id);
  button.addEventListener('click', () => scrollToReview(index));
  reviewDots.append(button);
  return button;
});

// These trailing cards let the last reviewer lead a full desktop row across the wrap.
for (const card of reviews.slice(0, 3)) {
  const copy = card.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  reviewTrack.append(copy);
}
function reviewPosition() {
  const spacing = reviews[1].offsetLeft - reviews[0].offsetLeft;
  return Math.round(reviewTrack.scrollLeft / spacing);
}
function scrollToReview(index) {
  reviewTrack.scrollTo({ left: reviewTrack.children[index].offsetLeft,
    behavior: motionEnabled() ? 'smooth' : 'instant' });
  scheduleReviews();
}
function scheduleReviews() {
  clearTimeout(reviewTimer);
  if (!reviewVisible || hoveringReviews || document.hidden || !motionEnabled()) return;
  reviewTimer = setTimeout(() => scrollToReview(reviewPosition() % reviews.length + 1), 5000);
}
function syncReviewDots() {
  const index = reviewPosition() % reviews.length;
  reviewButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
}
reviewTrack.addEventListener('scroll', () => {
  syncReviewDots();
  scheduleReviews();
}, { passive: true });
reviewTrack.addEventListener('scrollend', () => {
  const position = reviewPosition();
  if (position >= reviews.length) {
    reviewTrack.scrollTo({ left: reviews[position % reviews.length].offsetLeft, behavior: 'instant' });
  }
});
reviewTrack.addEventListener('pointerenter', event => {
  hoveringReviews = event.pointerType === 'mouse';
  scheduleReviews();
});
reviewTrack.addEventListener('pointerleave', () => { hoveringReviews = false; scheduleReviews(); });

new IntersectionObserver(([entry]) => {
  reviewVisible = entry.isIntersecting;
  scheduleReviews();
}).observe(reviewTrack);
document.addEventListener('visibilitychange', scheduleReviews);
motionControl.addEventListener('click', scheduleReviews);
motionPreference.addEventListener('change', scheduleReviews);
window.addEventListener('resize', syncReviewDots);
reviewDots.hidden = false;
syncReviewDots();
