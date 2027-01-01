// PORTFOLIO FUNCTIONALITY
// Content is defined in content.js; HTML templates are in index.html.
// ============================================================================
// 1. Render content and project templates
// ============================================================================
const make = (type, className, text) => {
  const node = document.createElement(type);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
};

function renderDetails(gallery, rows) {
  if (!rows?.length) return;
  const heading = make('h3', '', labels.technicalDetails);
  const table = make('table', 'technical-details');
  table.setAttribute('aria-label', labels.technicalDetails);
  const body = table.createTBody();
  for (const [parameter, value] of rows) {
    const row = body.insertRow();
    const name = make('th', '', parameter);
    name.scope = 'row';
    row.append(name, make('td', '', value));
  }
  gallery.after(heading, table);
}

function makeSlide(item) {
  const figure = make('figure');
  const video = item.type === 'video';
  const media = make(video ? 'video' : 'img');
  if (video) {
    media.controls = true;
    media.muted = media.defaultMuted = true;
    media.playsInline = true;
    media.preload = 'metadata';
    media.setAttribute('aria-label', item.alt || item.caption || labels.video);
    media.textContent = labels.videoFallback;
    if (item.poster) {
      if (item.printPoster === false) media.dataset.screenOnly = 'true';
      const poster = new Image();
      poster.onerror = () => {
        media.removeAttribute('poster');
        if (figure.closest('#case-content')) preparePrint();
      };
      poster.src = media.poster = item.poster;
    }
  } else {
    media.alt = item.alt ?? item.caption ?? '';
  }
  if (item.width) media.width = item.width;
  if (item.height) media.height = item.height;
  media.src = item.src;
  if (!video && typeof viewer.showModal === 'function') {
    const button = makeEnlargeButton(media, media.alt);
    button.prepend(media);
    figure.append(button);
  } else {
    figure.append(media);
  }
  if (item.caption) figure.append(make('figcaption', '', item.caption));
  return figure;
}

function labelThumbnail(button, item, index) {
  const name = item.type === 'video' ? labels.video : labels.image;
  const caption = item.caption || item.alt;
  button.setAttribute('aria-label', name + ' ' + (index + 1) + (caption ? ': ' + caption : ''));
}

function makeThumbnail(item, index, figure) {
  const video = figure.querySelector('video');
  const button = make('button', video ? 'video-thumb' : '');
  button.type = 'button';
  labelThumbnail(button, item, index);
  if (!video || item.poster) {
    const preview = make('img');
    preview.onerror = () => preview.remove();
    preview.alt = '';
    preview.src = video ? item.poster : item.src;
    button.append(preview);
  } else {
    // Reuse the player's first frame when available. The play icon also works
    // on browsers that defer loading frames until the visitor presses Play.
    const drawPreview = () => {
      const canvas = make('canvas');
      const ratio = Math.min(144 / video.videoWidth, 104 / video.videoHeight);
      canvas.width = Math.round(video.videoWidth * ratio);
      canvas.height = Math.round(video.videoHeight * ratio);
      canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
      button.prepend(canvas);
    };
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(drawPreview);
    else video.addEventListener('loadeddata', drawPreview, {once: true});
  }
  if (video) {
    const icon = make('span', 'play-symbol');
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon);
  }
  return button;
}

function playDemo(video) {
  if (!video) return;
  video.scrollIntoView({block:'nearest', behavior:'instant'});
  // Leave native controls available if the browser declines playback.
  video.play().catch(() => {});
}

function renderGallery(gallery, entries) {
  const items = (entries || []).filter(item => item?.src?.trim());
  if (!items.length) {
    gallery.remove();
    return;
  }
  gallery.setAttribute('aria-label', labels.gallery);
  const slides = items.map(makeSlide);
  gallery.querySelector('.slides').append(...slides);
  // Remove failed files from both navigation and print. Keep the same selection
  // when an earlier item fails, or advance if the selected item fails.
  let current = 0;
  const thumbnails = [];
  slides.forEach(slide => {
    slide.querySelector('img,video').addEventListener('error', () => {
      const index = slides.indexOf(slide);
      const active = gallery.closest('#case-content');
      slide.remove();
      slides.splice(index, 1);
      items.splice(index, 1);
      thumbnails.splice(index, 1)[0]?.remove();
      if (!slides.length) {
        gallery.remove();
      } else {
        if (index < current) current--;
        current = Math.min(current, slides.length - 1);
        thumbnails.forEach((thumb, i) => labelThumbnail(thumb, items[i], i));
        select(current);
        if (slides.length === 1) {
          observer?.disconnect();
          gallery.classList.remove('slideshow', 'portrait');
          gallery.removeAttribute('tabindex');
          gallery.querySelector('.gallery-nav').remove();
          counter.remove();
        }
      }
      if (active) preparePrint();
    }, {once:true});
  });
  if (slides.length === 1) return;

  gallery.tabIndex = 0;
  gallery.classList.add('slideshow');
  if (items.every(item => item.height > item.width)) gallery.classList.add('portrait');
  gallery.prepend(document.getElementById('gallery-controls-template').content.cloneNode(true));
  const strip = gallery.querySelector('.gallery-thumbs');
  const counter = gallery.querySelector('.gallery-count');
  items.forEach((item, i) => {
    const thumb = makeThumbnail(item, i, slides[i]);
    thumb.addEventListener('click', () => {
      const index = thumbnails.indexOf(thumb);
      select(index);
      playDemo(slides[index].querySelector('video'));
    });
    thumbnails.push(thumb);
  });
  strip.append(...thumbnails);

  function select(index) {
    const next = (index + slides.length) % slides.length;
    const previous = slides[current];
    if (next !== current) previous.querySelector('video')?.pause();
    // Keep keyboard navigation inside the gallery when the focused slide disappears.
    if (previous.contains(document.activeElement)) gallery.focus({preventScroll:true});
    current = next;
    slides.forEach((slide, i) => {
      slide.inert = i !== current;
      thumbnails[i].setAttribute('aria-current', String(i === current));
    });
    counter.textContent = (current + 1) + ' / ' + slides.length;
    const selected = thumbnails[current];
    if (strip.contains(document.activeElement)) selected.focus({preventScroll:true});
    revealSelection();
  }
  function revealSelection() {
    if (!strip.clientWidth) return;
    counter.classList.toggle('sr-only', strip.scrollWidth <= strip.clientWidth);

    const selected = thumbnails[current];
    // Scroll only the thumbnail row, never the project dialog or page.
    const left = selected.offsetLeft;
    if (left < strip.scrollLeft) strip.scrollLeft = left;
    else if (left + selected.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = left + selected.offsetWidth - strip.clientWidth;
    }
  }
  const previous = gallery.querySelector('.previous');
  const next = gallery.querySelector('.next');
  previous.setAttribute('aria-label', labels.previous);
  next.setAttribute('aria-label', labels.next);
  previous.addEventListener('click', () => select(current - 1));
  next.addEventListener('click', () => select(current + 1));
  gallery.addEventListener('keydown', event => {
    if (slides.length < 2 || event.target.closest('video')) return;
    if (event.altKey || event.ctrlKey || event.metaKey || document.fullscreenElement) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  const observer = 'ResizeObserver' in window ? new ResizeObserver(revealSelection) : null;
  if (observer) observer.observe(strip);
  else window.addEventListener('resize', revealSelection);
  gallery.closest('.study').addEventListener('projectclose', () => { if (slides.length > 1) select(0) });
  select(0);
}

function renderPortfolio() {
  const viewerTip = document.querySelector('.viewer-tip');
  viewerTip.dataset.desktop = labels.desktopZoomTip;
  viewerTip.dataset.mobile = labels.mobileZoomTip;
  const about = document.getElementById('about');
  about.querySelector('h1').textContent = profile.name;
  const contactTemplate = document.getElementById('contact-links-template');
  // Derive the telephone URI from the displayed number. Default to Canada (+1).
  const digits = profile.phone.replace(/\D/g, '');
  const phoneLink = 'tel:+' + (profile.phone.trim().startsWith('+') || digits.length !== 10 ? digits : '1' + digits);
  const values = [
    [phoneLink, profile.phone],
    ['mailto:' + profile.email, profile.email],
    [profile.linkedin, labels.linkedinLabel]
  ];
  document.querySelectorAll('.contacts').forEach(address => {
    address.replaceChildren(contactTemplate.content.cloneNode(true));
    const links = address.querySelectorAll('a');
    links.forEach((link, i) => {
      link.href = values[i][0];
      link.append(document.createTextNode(values[i][1]));
    });
  });
  const intro = about.querySelector('.intro');
  const first = document.createElement('p');
  first.textContent = profile.introduction;
  const second = document.createElement('p');
  const emphasis = document.createElement('strong');
  emphasis.textContent = profile.availability;
  second.append(profile.availabilityBefore, emphasis, profile.availabilityAfter);
  intro.append(first, second);
  const university = document.createElement('strong');
  university.textContent = profile.university;
  about.querySelector('.education').append(university, ' | ' + profile.degree + ' | ' + profile.graduation);
  const resumeLink = about.querySelector('.resume-link');
  resumeLink.href = profile.resume;
  resumeLink.append(document.createTextNode(labels.resumeLabel));
  resumeLink.setAttribute('aria-label', labels.resumeLabel + ' (opens in a new tab)');
  document.getElementById('project-title').textContent = labels.projectsHeading;

  document.querySelector('#case-dialog .modal-head .meta')
    .textContent = labels.projectDetails;
  // Category definitions are the single source of truth for filter names and order.
  const categories = Object.values(categoryNames);
  const filterBar = document.querySelector('.filters');
  ['All', ...categories.filter(category => category !== 'All')].forEach(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.value = category;
    button.setAttribute('aria-pressed', String(category === 'All'));
    button.textContent = category === 'All'
      ? labels.allProjects
      : category;
    filterBar.append(button);
  });

  const cardTemplate = document.getElementById('project-card-template');
  const studyTemplate = document.getElementById('project-study-template');
  const cardContainer = document.querySelector('.cards');
  const studyContainer = document.getElementById('case-studies');
  projects.forEach(project => {
    const id = 'project-' + project.id;
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    // Keep the primary label on the card, but allow additional filter memberships.
    card.dataset.fields = JSON.stringify([...new Set([project.category, ...(project.filterCategories || [])])]);
    const link = card.querySelector('.project-link');
    link.href = '#' + id;
    link.setAttribute('aria-label', 'View project: ' + project.title);
    if (project.thumbnailStyle) card.querySelector('.card-art').classList.add(...project.thumbnailStyle.split(/\s+/));
    const art = card.querySelector('.card-art');
    if (project.thumbnail && project.gallery?.some(item => item?.type === 'video' && item.src?.trim())
        && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
      const play = make('button', 'video-badge');
      play.type = 'button';
      play.title = 'Play video';
      play.setAttribute('aria-label', 'Play video: ' + project.title);
      play.setAttribute('aria-haspopup', 'dialog');
      play.append(make('span', 'zoom-symbol'));
      play.addEventListener('click', () => {
        openCase(link, play);
        const thumb = content.querySelector('.video-thumb');
        if (thumb) thumb.click();
        else playDemo(content.querySelector('video'));
      });
      card.append(play);
    }
    const thumbnail = art.querySelector('img');
    // Only use the explicitly assigned thumbnail; never guess from the gallery.
    if (project.thumbnail) {
      thumbnail.addEventListener('error', () => {
        art.hidden = true;
        card.querySelector('.video-badge')?.remove();
        card.querySelector(':scope > .enlarge')?.remove();
        preparePrint();
      }, {once: true});
      thumbnail.src = project.thumbnail;
    } else {
      art.hidden = true;
    }
    const meta = card.querySelectorAll('.card-meta span');
    meta[0].textContent = project.category;
    meta[1].textContent = project.year;
    card.querySelector('h3').textContent = project.title;
    card.querySelector('.project-link > p').textContent = project.summary;
    cardContainer.append(card);

    const study = studyTemplate.content.firstElementChild.cloneNode(true);
    study.id = id;
    study.setAttribute('aria-label', project.title);
    study.querySelector('h2').textContent = project.title;
    const context = study.querySelectorAll('.project-context strong');
    context[0].textContent = project.context;
    context[1].textContent = project.date;
    study.querySelector('.tools-line b').textContent = labels.tools;
    study.querySelector('.tools-line').append(' ' + project.tools.join(' · '));
    const headings = study.querySelectorAll('h3');
    headings[0].textContent = labels.what;
    headings[1].textContent = labels.how;
    headings[2].textContent = labels.result;
    const sections = study.querySelectorAll('h3 + p');
    [project.what, project.how, project.result].forEach((value, i) => { sections[i].textContent = value; });
    const gallery = study.querySelector('.gallery');
    renderDetails(gallery, project.technicalDetails);
    // No gallery requests until this project is opened, including direct links.
    study.addEventListener('projectopen', () => renderGallery(gallery, project.gallery), {once:true});
    studyContainer.append(study);
  });
}
renderPortfolio();

// Compact contact bar, derived from the same links as the introduction.
function setupContactBar() {
  const about = document.getElementById('about');
  const bar = make('div', 'contact-bar');
  const inner = make('div', 'shell');
  const home = make('a', 'home', profile.name);
  home.href = '#top';
  const contacts = about.querySelector('.contacts').cloneNode(true);
  for (const link of contacts.querySelectorAll('a')) {
    link.title = link.textContent.trim();
    link.setAttribute('aria-label', link.title);
  }
  const resume = about.querySelector('.resume-link').cloneNode(true);
  resume.textContent = labels.shortResume || 'Resume';
  inner.append(home, contacts, resume);
  bar.append(inner);
  document.body.prepend(bar);
  function update() {
    bar.hidden = about.getBoundingClientRect().bottom > 0;
  }
  window.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  update();
}
setupContactBar();

// ============================================================================
// 2. Category filtering
// ============================================================================
const filters = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');
filters.forEach(button => button.addEventListener('click', () => {
  let visible = 0;
  filters.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  cards.forEach(card => {
    card.hidden = button.dataset.value !== 'All' && !JSON.parse(card.dataset.fields).includes(button.dataset.value);
    if (!card.hidden) visible++;
  });
  preparePrint();
  document.getElementById('filter-status').textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
}));


// ============================================================================
// 3. Project dialog and image viewer
// ============================================================================
const dialog = document.getElementById('case-dialog');
const content = document.getElementById('case-content');
const archive = document.getElementById('case-studies');
let opener;

// The same viewer works from the overview and from inside a project dialog.
const viewer = document.getElementById('image-viewer');
const photo = document.getElementById('viewer-photo');
const stage = document.getElementById('image-stage');
const zoomIn = document.getElementById('zoom-in');
const zoomOut = document.getElementById('zoom-out');
const zoomLevel = document.getElementById('zoom-level');
const pointers = new Map();
const limit = (n, max) => Math.min(max, Math.max(-max, n));
let scale = 1, dx = 0, dy = 0, tap = null;

function renderPhoto() {
  const maxX = Math.max(0, (photo.offsetWidth * scale - stage.clientWidth) / 2);
  const maxY = Math.max(0, (photo.offsetHeight * scale - stage.clientHeight) / 2);
  dx = limit(dx, maxX);
  dy = limit(dy, maxY);
  photo.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')';
  zoomLevel.value = Math.round(scale * 100) + '%';
  zoomOut.disabled = scale <= 1;
  zoomIn.disabled = scale >= 5;
}
function fitPhoto() {
  if (!viewer.open || !photo.naturalWidth) return;
  const ratio = Math.min(stage.clientWidth / photo.naturalWidth, stage.clientHeight / photo.naturalHeight);
  photo.style.width = Math.floor(photo.naturalWidth * ratio) + 'px';
  photo.style.height = Math.floor(photo.naturalHeight * ratio) + 'px';
  scale = 1;
  dx = dy = 0;
  renderPhoto();
}
function zoomTo(value, anchor = {x:0, y:0}, target = anchor) {
  const next = Math.min(5, Math.max(1, value));
  dx = target.x - (anchor.x - dx) * next / scale;
  dy = target.y - (anchor.y - dy) * next / scale;
  scale = next;
  renderPhoto();
}
function openPhoto(image) {
  const card = image.closest('.card');
  const project = card && projects.find(item => '#project-' + item.id === card.querySelector('.project-link').hash);
  const matchingImage = project?.gallery?.find(item => item?.src === image.getAttribute('src'));
  document.getElementById('image-caption').textContent =
    matchingImage?.caption || image.closest('figure')?.querySelector('figcaption')?.textContent ||
    image.alt || card?.querySelector('h3').textContent || '';
  photo.alt = image.alt;
  photo.src = image.currentSrc || image.src;
  viewer.showModal();
  fitPhoto();
}
function makeEnlargeButton(image, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'enlarge';
  button.setAttribute('aria-label', 'Enlarge ' + label);
  button.setAttribute('aria-haspopup', 'dialog');
  button.title = 'Enlarge image';
  button.append(document.getElementById('zoom-symbol').content.cloneNode(true));
  button.addEventListener('click', () => openPhoto(image));
  return button;
}
if (typeof viewer.showModal === 'function') {
  cards.forEach(card => {
    const image = card.querySelector('.card-art:not([hidden]) img[src]');
    if (image) card.append(makeEnlargeButton(image, card.querySelector('h3').textContent + ' image'));
  });
}
photo.addEventListener('load', fitPhoto);
if ('ResizeObserver' in window) new ResizeObserver(fitPhoto).observe(stage);
else window.addEventListener('resize', fitPhoto);

zoomIn.addEventListener('click', () => zoomTo(scale + .5));
zoomOut.addEventListener('click', () => zoomTo(scale - .5));
document.getElementById('zoom-fit').addEventListener('click', fitPhoto);
document.getElementById('close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close() });
viewer.addEventListener('close', () => {
  pointers.clear();
  tap = null;
  photo.removeAttribute('src');
  photo.removeAttribute('style');
});
viewer.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  switch (e.key) {
    case '+': case '=': zoomTo(scale + .5); break;
    case '-': zoomTo(scale - .5); break;
    case '0': fitPhoto(); break;
    case 'ArrowLeft': dx += 50; break;
    case 'ArrowRight': dx -= 50; break;
    case 'ArrowUp': dy += 50; break;
    case 'ArrowDown': dy -= 50; break;
    default: return;
  }
  e.preventDefault();
  if (e.key.startsWith('Arrow')) renderPhoto();
});

// Zoom around the mouse or the midpoint of two fingers.
function point(e) {
  const r = stage.getBoundingClientRect();
  return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
}
const distance = (a,b) => Math.hypot(a.x - b.x, a.y - b.y);
const middle = (a,b) => ({x:(a.x + b.x)/2, y:(a.y + b.y)/2});
stage.addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  const amount = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1);
  zoomTo(scale * Math.exp(-amount * .0025), point(e));
}, {passive:false});
stage.addEventListener('pointerdown', e => {
  if (e.button !== 0 || pointers.size === 2) return;
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, point(e));
  tap = pointers.size === 1 ? point(e) : null;
});
stage.addEventListener('pointermove', e => {
  const old = pointers.get(e.pointerId);
  if (!old) return;
  const next = point(e);
  if (tap && distance(tap, next) > 5) tap = null;
  if (pointers.size === 2) {
    const other = Array.from(pointers.values()).find(p => p !== old);
    const factor = distance(other, next) / Math.max(1, distance(other, old));
    zoomTo(scale * factor, middle(old, other), middle(next, other));
  } else {
    dx += next.x - old.x;
    dy += next.y - old.y;
    renderPhoto();
  }
  pointers.set(e.pointerId, next);
});
stage.addEventListener('pointerup', e => {
  if (!pointers.delete(e.pointerId)) return;
  if (tap && distance(tap, point(e)) <= 5) zoomTo(scale > 1 ? 1 : 2, tap);
  tap = null;
});
stage.addEventListener('lostpointercapture', e => {
  if (pointers.delete(e.pointerId)) tap = null;
});


// ============================================================================
// 4. Project navigation
// ============================================================================
function archiveCase() {
  const current = content.firstElementChild;
  if (!current) return;
  current.querySelectorAll('video').forEach(video => {
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
  });
  current.dispatchEvent(new Event('projectclose'));
  archive.append(current);
}

function updateCaseTitle() {
  const title = content.querySelector('h2');
  const head = dialog.querySelector('.modal-head');
  const text = title && title.getBoundingClientRect().bottom <= head.getBoundingClientRect().bottom
    ? title.textContent : labels.projectDetails;
  const label = head.querySelector('.meta');
  if (label.textContent !== text) label.textContent = text;
}
dialog.addEventListener('scroll', updateCaseTitle, {passive:true});
function syncCase() {
  if (viewer.open) viewer.close();
  const project = document.getElementById(location.hash.slice(1));
  if (project && project.matches('.study')) {
    if (content.firstElementChild !== project) {
      archiveCase();
      content.append(project);
      project.dispatchEvent(new Event('projectopen'));
    }
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    dialog.scrollTop = 0;
    updateCaseTitle();
  } else if (dialog.open) {
    dialog.close();
    document.body.classList.remove('modal-open');
    archiveCase();
    if (opener && opener.isConnected) opener.focus({preventScroll:true});
    opener = null;
  }
  preparePrint();
}
function openCase(link, trigger) {
  opener = trigger;
  history.pushState({portfolioCase:true}, '', link.hash);
  syncCase();
}
function closeCase() {
  if (history.state && history.state.portfolioCase) {
    history.back();
  } else {
    history.replaceState(null, '', '#projects');
    syncCase();
    document.getElementById('projects').scrollIntoView();
  }
}


// ============================================================================
// 5. Print and PDF layout
// ============================================================================
// Generate the paper layout from the same project text and full photos.
// Keep it in normal document flow so a modal cannot clip a printed page.
const paper = document.createElement('div');
paper.id = 'print-pages';
document.body.append(paper);
// Printed URLs are absolute, so links work outside the website as well.
function printLink(text, href) {
  const a = make('a', '', text);
  a.href = href;
  return a;
}
function printURL(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
function paperHeader(firstPage) {
  const head = make('header', 'paper-header' + (firstPage ? ' paper-full' : ' paper-continuation'));
  const contacts = document.querySelectorAll('#about .contacts a');
  const phone = () => printLink(profile.phone, contacts[0].href);
  const email = () => printLink(profile.email, contacts[1].href);
  const linkedin = () => printLink(printURL(profile.linkedin), profile.linkedin);
  const line = (...items) => {
    const row = make('div', 'paper-contact-line');
    items.forEach((item, i) => {
      if (i && firstPage) row.append(make('span', 'paper-separator', '|'));
      row.append(item);
    });
    return row;
  };
  if (firstPage) {
    head.append(make('h1', '', profile.name),
      line(make('span', '', profile.location), phone(), email()),
      line(linkedin(), printLink(printURL(profile.portfolio), profile.portfolio)));
    {
      const education = line(make('strong', '', profile.university), make('span', '', profile.degree), make('span', '', profile.graduation));
      education.classList.add('paper-education');
      head.append(education);
    }
  } else {
    head.append(line(phone(), email(), linkedin()));
  }
  return head;
}
function paperFooter(page, total) {
  const footer = make('div', 'paper-footer');
  footer.append(make('span', '', profile.name), make('span', '', `${labels.page} ${page} ${labels.of} ${total}`));
  return footer;
}
function overviewRow(card) {
  const id = card.querySelector('.project-link').hash.slice('#project-'.length);
  const project = projects.find(p => p.id === id);
  const url = new URL('#project-' + id, profile.portfolio).href;
  const img = card.querySelector('.card-art:not([hidden]) img[src]');
  const row = make('article', 'paper-row');
  const title = make('div', 'paper-project-title');
  const h3 = make('h3');
  h3.append(printLink(project.title, url));
  title.append(h3, make('span', '', project.date));
  const context = make('p', 'paper-context');
  const split = project.context.indexOf(',');
  if (split < 0) context.append(make('strong', '', project.context));
  else context.append(make('strong', '', project.context.slice(0, split)), project.context.slice(split));
  const middle = make('div', 'paper-middle');
  if (img) {
    const photo = printLink('', url);
    photo.className = 'paper-photo';
    const copy = img.cloneNode(false);
    copy.alt = project.title;
    photo.append(copy);
    middle.append(photo);
  } else middle.classList.add('no-photo');
  const summary = make('div', 'paper-summary');
  for (const [label, text] of [[labels.tools, project.tools.join(' · ')], [labels.what, project.what], [labels.how, project.how]]) {
    if (!text) continue;
    const field = make('div', 'paper-field');
    field.append(make('strong', '', label), make('p', '', text));
    summary.append(field);
  }
  middle.append(summary);
  const result = make('div', 'paper-result');
  result.append(make('strong', '', labels.result), make('p', '', project.result));
  row.append(title, context, middle, result);
  return row;
}
function printOverview() {
  const visible = Array.from(cards).filter(card => !card.hidden);
  const isAll = document.querySelector('.filters button[data-value="All"]')?.getAttribute('aria-pressed') === 'true';
  const byId = new Map(visible.map(card => [card.querySelector('.project-link').hash.slice('#project-'.length), card]));
  const selected = isAll && Array.isArray(settings.printProjectIds)
    ? [...new Set(settings.printProjectIds)].map(id => byId.get(id)).filter(Boolean)
    : visible;
  const perPage = Number.isInteger(settings.printProjectsPerPage) && settings.printProjectsPerPage > 0
    ? settings.printProjectsPerPage : 3;
  const total = Math.max(1, Math.ceil(selected.length / perPage));
  const sheets = document.createDocumentFragment();
  for (let page = 0; page < total; page++) {
    const sheet = make('section', 'sheet overview');
    const heading = make('h2', 'paper-heading');
    heading.append(printLink(labels.portfolioHeading, profile.portfolio));
    const body = make('div', 'paper-projects');
    selected.slice(page * perPage, (page + 1) * perPage).forEach(card => body.append(overviewRow(card)));
    sheet.append(paperHeader(page === 0), heading, body, paperFooter(page + 1, total));
    sheets.append(sheet);
  }
  paper.replaceChildren(sheets);
}
function printProject(project) {
  const body = project.querySelector('.study-body');
  const title = body.querySelector('h2').textContent;
  const url = new URL('#' + project.id, profile.portfolio).href;
  const groups = [];
  // Keep the project title, context and tools together; keep each heading with its text/table.
  const introduction = make('div', 'paper-detail-group');
  const heading = make('h2');
  heading.append(printLink(title, url));
  introduction.append(heading, body.querySelector('.project-context').cloneNode(true), body.querySelector('.tools-line').cloneNode(true));
  groups.push(introduction);
  for (const child of body.querySelectorAll('h3')) {
    const group = make('div', 'paper-detail-group');
    group.append(child.cloneNode(true));
    if (child.nextElementSibling?.matches('p,table')) group.append(child.nextElementSibling.cloneNode(true));
    groups.push(group);
  }
  // Print every still in content order. Only explicit video posters qualify.
  const photos = [];
  body.querySelectorAll('.slides figure').forEach(figure => {
    const img = figure.querySelector('img');
    const poster = figure.querySelector('video:not([data-screen-only])')?.poster;
    if (!img && !poster) return;
    const copy = make('figure');
    const preview = img ? img.cloneNode(false) : make('img');
    if (poster) preview.src = poster;
    copy.append(preview);
    const caption = figure.querySelector('figcaption');
    if (caption) copy.append(caption.cloneNode(true));
    photos.push(copy);
  });
  const perRow = photos.length === 3 ? 3 : 2;
  for (let i = 0; i < photos.length; i += perRow) {
    const row = make('div', 'paper-photos paper-detail-group');
    row.append(...photos.slice(i, i + perRow));
    groups.push(row);
  }
  // Measure at the actual Letter print width, using the same typography as print.
  // Explicit sheets provide the right header and footer on every physical page.
  paper.replaceChildren();
  paper.classList.add('paper-measuring');
  const sheets = [];
  let sheet, detail, footer;
  function newSheet() {
    const first = sheets.length === 0;
    sheet = make('section', 'sheet project-sheet');
    sheet.append(paperHeader(first));
    if (!first) {
      const continuation = make('h2', 'paper-detail-continuation');
      continuation.append(printLink(title, url));
      sheet.append(continuation);
    }
    detail = make('div', 'paper-detail-body');
    footer = paperFooter(sheets.length + 1, 1);
    sheet.append(detail, footer);
    paper.append(sheet);
    sheets.push(sheet);
  }
  try {
    newSheet();
    // CSS physical units: 737pt of usable height, with a 1pt safety margin.
    const available = 737 * 96 / 72;
    for (const group of groups) {
      detail.append(group);
      // If a photo row is only slightly too tall, shrink it modestly rather
      // than creating a nearly empty page. Never reduce a photo below 128pt.
      if (group.matches('.paper-photos') && sheet.getBoundingClientRect().height > available) {
        const image = group.querySelector('img');
        const currentHeight = image.getBoundingClientRect().height;
        const overflow = sheet.getBoundingClientRect().height - available;
        const reduced = Math.floor(currentHeight - overflow - 2);
        if (reduced >= 128 * 96 / 72) group.style.setProperty('--paper-photo-height', reduced + 'px');
      }
      if (sheet.getBoundingClientRect().height > available && detail.childElementCount > 1) {
        group.style.removeProperty('--paper-photo-height');
        group.remove();
        newSheet();
        detail.append(group);
      }
    }
    sheets.forEach((page, i) => page.querySelector('.paper-footer').replaceWith(paperFooter(i + 1, sheets.length)));
  } finally {
    paper.classList.remove('paper-measuring');
  }
}
function preparePrint() {
  const active = content.firstElementChild || archive.querySelector('.study:target');
  if (active) printProject(active);
  else printOverview();
  document.documentElement.classList.toggle('print-ready', paper.hasChildNodes());
}
// All stills in the open project are available to the print layout.
window.addEventListener('beforeprint', preparePrint);
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('a[href^="#project-"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openCase(link, link);
    });
  });
  document.getElementById('close-case').addEventListener('click', closeCase);
  dialog.addEventListener('cancel', event => {event.preventDefault(); closeCase()});
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) closeCase();
  });
  window.addEventListener('popstate', syncCase);
  window.addEventListener('hashchange', syncCase);
  syncCase();
} else {
  const openTarget = () => {
    archive.querySelector('.study:target')?.dispatchEvent(new Event('projectopen'));
    preparePrint();
  };
  window.addEventListener('hashchange', openTarget);
  openTarget();
}

