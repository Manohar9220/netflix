/* =========================================================
   Flixora: a learning project built with Vanilla JavaScript
   ========================================================= */

/* ---------- 1. Movie data ---------- */
const TMDB = 'https://image.tmdb.org/t/p/';

// Demo clip used instead of real trailers (a free sample video from MDN).
// Replace it, or give any movie its own "trailer" property with an .mp4 link.
const DEMO_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

// An empty poster/background means "draw artwork for me" (see makeArt below).
const movies = [
  { id: 1, title: 'Interstellar', type: 'movie', genre: ['Sci-Fi', 'Drama'], rating: 8.7, year: 2014,
    poster: TMDB + 'w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg',
    background: TMDB + 'w1280/8sNiAPPYU14PUepFNeSNGUTiHW.jpg',
    description: 'With Earth running out of food, a former pilot leads a crew through a wormhole in search of a new home for humanity.' },
  { id: 2, title: 'Inception', type: 'movie', genre: ['Sci-Fi', 'Action'], rating: 8.8, year: 2010,
    poster: TMDB + 'w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg',
    background: TMDB + 'w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
    description: 'A thief who steals secrets from dreams is offered a way home if he can plant an idea instead.' },
  { id: 3, title: 'The Dark Knight', type: 'movie', genre: ['Action', 'Drama'], rating: 9.0, year: 2008,
    poster: TMDB + 'w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    background: TMDB + 'w1280/9FE5eD92WfVCiivM9Pq9GVSrlWk.jpg',
    description: 'Batman faces the Joker, a criminal mastermind who wants to plunge Gotham City into chaos.' },
  { id: 4, title: 'Stranger Things', type: 'tv', genre: ['Sci-Fi', 'Drama'], rating: 8.7, year: 2016,
    poster: TMDB + 'w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg',
    background: TMDB + 'w1280/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg',
    description: 'When a boy vanishes from a small town, his friends uncover secret experiments and a girl with strange powers.' },
  { id: 5, title: 'Wednesday', type: 'tv', genre: ['Comedy', 'Mystery'], rating: 8.0, year: 2022,
    poster: 'https://static0.moviewebimages.com/wordpress/wp-content/uploads/sharedimages/2025/06/03182718_poster_w780.jpg',
    background: TMDB + 'w1280/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg',
    description: 'Wednesday Addams investigates a string of mysteries while navigating life at Nevermore Academy.' },
  { id: 6, title: 'Extraction', type: 'movie', genre: ['Action', 'Thriller'], rating: 6.8, year: 2020,
    poster: 'https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fmetadata-static.plex.tv%2F7%2Fgracenote%2F7f232eb62ee4897d74420268a220a1b3.jpg',
    background: 'https://images.plex.tv/photo?size=large-1920&scale=1&url=https%3A%2F%2Fmetadata-static.plex.tv%2Fe%2Fgracenote%2Fe0bf870cdc07b4cb961092ce13cbd1db.jpg',
    description: 'A mercenary takes on a deadly mission to rescue the kidnapped son of a crime lord.' },
  { id: 7, title: 'The Adam Project', type: 'movie', genre: ['Sci-Fi', 'Comedy', 'Action'], rating: 6.7, year: 2022,
    poster: TMDB + 'w500/wFjboE0aFZNbVOF05fzrka9Fqyx.jpg',
    background: '',
    description: 'A time-travelling pilot teams up with his 12-year-old self to save the future.' },
  { id: 8, title: 'Jumanji: Welcome to the Jungle', type: 'movie', genre: ['Comedy', 'Action'], rating: 6.9, year: 2017,
    poster: 'https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fmetadata-static.plex.tv%2Fe%2Fgracenote%2Feef6f0b1e5c10cc729442e6dc2ecd2f3.jpg',
    background: 'https://images.plex.tv/photo?size=large-1920&scale=1&url=https%3A%2F%2Fmetadata-static.plex.tv%2Fd%2Fgracenote%2Fd2729c07ed46ac91367f4520dce5e52b.jpg',
    description: 'Four students are pulled into a video game and must play as its heroes to get home.' },

  // Extra titles to fill the rows. They use generated artwork.
  { id: 9, title: 'The Matrix', type: 'movie', genre: ['Sci-Fi', 'Action'], rating: 8.7, year: 1999, poster: '', background: '',
    description: 'A hacker learns that the world he knows is a simulation and joins the fight against its machine rulers.' },
  { id: 10, title: 'Mad Max: Fury Road', type: 'movie', genre: ['Action'], rating: 8.1, year: 2015, poster: '', background: '',
    description: 'In a desert wasteland, a drifter and a rebel driver flee a tyrant in a relentless road chase.' },
  { id: 11, title: 'The Office', type: 'tv', genre: ['Comedy'], rating: 9.0, year: 2005, poster: '', background: '',
    description: 'A mockumentary about the awkward everyday life of employees at a paper company.' },
  { id: 12, title: 'The Grand Budapest Hotel', type: 'movie', genre: ['Comedy', 'Drama'], rating: 8.1, year: 2014, poster: '', background: '',
    description: 'A legendary concierge and his lobby boy are swept into a caper over a priceless painting.' },
  { id: 13, title: 'Dune', type: 'movie', genre: ['Sci-Fi', 'Drama'], rating: 8.0, year: 2021, poster: '', background: '',
    description: 'A young noble must survive on a hostile desert planet that holds the most valuable substance in the universe.' },
  { id: 14, title: 'Breaking Bad', type: 'tv', genre: ['Drama', 'Thriller'], rating: 9.5, year: 2008, poster: '', background: '',
    description: 'A chemistry teacher with a grim diagnosis turns to making drugs, and it changes who he is.' }
];

// The home page rows. Each one has a function that picks its movies.
const ROWS = [
  { title: 'Trending Now',        pick: list => byIds(list, [5, 4, 13, 7, 6, 1, 8, 2]) },
  { title: 'Popular on Flixora',  pick: list => byIds(list, [2, 3, 14, 11, 4, 5, 9, 8]) },
  { title: 'Action Movies',       pick: list => list.filter(m => m.type === 'movie' && m.genre.includes('Action')) },
  { title: 'Comedy Movies',       pick: list => list.filter(m => m.type === 'movie' && m.genre.includes('Comedy')) },
  { title: 'Sci-Fi Movies',       pick: list => list.filter(m => m.type === 'movie' && m.genre.includes('Sci-Fi')) },
  { title: 'Top Rated',           pick: list => [...list].sort((a, b) => b.rating - a.rating).slice(0, 8) }
];

const FILTERS = ['All', 'Action', 'Comedy', 'Sci-Fi', 'Drama', 'Thriller', 'Top Rated'];
const FEATURED = [1, 3, 2]; // IDs shown in the big banner

/* ---------- 2. State and page elements ---------- */
const state = { view: 'home', filter: 'All', query: '', myList: loadList(), heroIndex: 0, openId: null };
const $ = selector => document.querySelector(selector);
let lastFocused = null; // where to return keyboard focus after the modal closes
let toastTimer;

/* ---------- 3. Helpers ---------- */
function byIds(list, ids) {
  return ids.map(id => list.find(m => m.id === id)).filter(Boolean);
}

function findMovie(id) {
  return movies.find(m => m.id === Number(id));
}

// Creates an SVG picture with the title on it, used when there is no image
// or an image link stops working.
function makeArt(movie, wide) {
  const w = wide ? 1280 : 400;
  const h = wide ? 720 : 600;
  const hue = (movie.id * 47) % 360;
  const words = movie.title.toUpperCase().split(' ');
  const text = wide ? '' : words.map((word, i) =>
    `<text x="200" y="${330 - words.length * 30 + i * 60}" text-anchor="middle" fill="#fff" font-family="Impact, sans-serif" font-size="${word.length > 9 ? 40 : 52}">${word}</text>`
  ).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue},60%,38%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360},55%,8%)"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <circle cx="${w * 0.75}" cy="${h * 0.28}" r="${h * 0.22}" fill="#fff" opacity=".12"/>
    <path d="M0 ${h} L${w * 0.35} ${h * 0.68} L${w * 0.6} ${h * 0.85} L${w} ${h * 0.6} V${h}Z" fill="#000" opacity=".45"/>
    ${text}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function posterOf(movie) { return movie.poster || makeArt(movie, false); }
function backdropOf(movie) { return movie.background || movie.poster || makeArt(movie, true); }

// Sets a background image, falling back to generated art if the link fails.
function setBackdrop(element, movie) {
  const url = backdropOf(movie);
  element.style.backgroundImage = `url("${url}")`;
  element.dataset.url = url;
  const test = new Image();
  test.onerror = () => {
    if (element.dataset.url === url) element.style.backgroundImage = `url("${makeArt(movie, true)}")`;
  };
  test.src = url;
}

/* ---------- 4. My List (saved in localStorage) ---------- */
function loadList() {
  try {
    const saved = JSON.parse(localStorage.getItem('flixora-list'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // storage blocked or data damaged
  }
}

function saveList() {
  try { localStorage.setItem('flixora-list', JSON.stringify(state.myList)); }
  catch { /* the list still works until the page is closed */ }
}

const inList = id => state.myList.includes(id);

// Adds the movie if it is missing, removes it if it is already saved.
function toggleList(id) {
  const movie = findMovie(id);
  if (inList(movie.id)) {
    state.myList = state.myList.filter(savedId => savedId !== movie.id);
    showToast(`Removed ${movie.title} from My List`);
  } else {
    state.myList.push(movie.id);
    showToast(`Added ${movie.title} to My List`);
  }
  saveList();
  updateListButtons();
  if (state.view === 'mylist') renderContent();
}

// Keeps every + / ✓ button and the counter in sync without redrawing rows,
// so rows do not jump back to the start.
function updateListButtons() {
  $('#listCount').textContent = state.myList.length;
  document.querySelectorAll('[data-action="list"]').forEach(button => {
    const saved = inList(Number(button.dataset.id));
    button.textContent = saved ? '✓' : '+';
    button.setAttribute('aria-label', saved ? 'Remove from My List' : 'Add to My List');
  });
  $('#heroList').textContent = inList(FEATURED[state.heroIndex]) ? '✓' : '+';
  if (state.openId) $('#modalList').textContent = inList(state.openId) ? '✓ In My List' : '+ My List';
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ---------- 5. Rendering ---------- */
function cardHTML(movie) {
  return `
    <article class="card">
      <button class="card-poster" data-action="info" data-id="${movie.id}" aria-label="More about ${movie.title}">
        <img src="${posterOf(movie)}" alt="${movie.title} poster" loading="lazy" data-id="${movie.id}">
      </button>
      <div class="card-hover">
        <div class="card-buttons">
          <button class="mini mini-play" data-action="play" data-id="${movie.id}" aria-label="Play ${movie.title}">▶</button>
          <button class="mini" data-action="list" data-id="${movie.id}">+</button>
          <button class="mini" data-action="info" data-id="${movie.id}" aria-label="More info">ⓘ</button>
        </div>
        <p>${movie.genre.join(' • ')}</p>
      </div>
      <h3>${movie.title}</h3>
      <p class="card-meta"><span class="star">★ ${movie.rating.toFixed(1)}</span> ${movie.year}</p>
    </article>`;
}

// Applies the current view (Home, TV Shows...), category and search text.
function getVisibleMovies() {
  let list = movies.filter(movie => {
    if (state.view === 'tv' && movie.type !== 'tv') return false;
    if (state.view === 'movies' && movie.type !== 'movie') return false;
    if (state.view === 'mylist' && !inList(movie.id)) return false;
    if (!['All', 'Top Rated'].includes(state.filter) && !movie.genre.includes(state.filter)) return false;
    const searchable = `${movie.title} ${movie.genre.join(' ')} ${movie.year}`.toLowerCase();
    return searchable.includes(state.query);
  });
  if (state.filter === 'Top Rated') list = list.sort((a, b) => b.rating - a.rating).slice(0, 8);
  return list;
}

// Shows either the category rows or a grid of matching titles.
function renderContent() {
  const list = getVisibleMovies();
  const showRows = ['home', 'movies', 'tv'].includes(state.view) && state.filter === 'All' && !state.query;
  const content = $('#content');

  $('#hero').hidden = !(state.view === 'home' && state.filter === 'All' && !state.query);
  document.body.classList.toggle('no-hero', $('#hero').hidden);

  if (showRows) {
    // On the TV Shows page the row names say "Shows" and include TV titles.
    const rows = state.view === 'tv'
      ? [ { title: 'Popular TV Shows', pick: l => l },
          { title: 'Comedy Shows', pick: l => l.filter(m => m.genre.includes('Comedy')) },
          { title: 'Drama Shows', pick: l => l.filter(m => m.genre.includes('Drama')) },
          ROWS[5] ]
      : ROWS;

    content.innerHTML = rows.map(row => {
      const items = row.pick(list);
      if (!items.length) return '';
      return `
        <section class="row">
          <h2>${row.title}</h2>
          <div class="row-wrap">
            <button class="arrow left" data-scroll="-1" aria-label="Scroll left">‹</button>
            <div class="track">${items.map(cardHTML).join('')}</div>
            <button class="arrow right" data-scroll="1" aria-label="Scroll right">›</button>
          </div>
        </section>`;
    }).join('');
  } else {
    const names = { home: 'Browse', tv: 'TV Shows', movies: 'Movies', mylist: 'My List' };
    content.innerHTML = `<section class="results"><h2></h2><div class="grid">${list.map(cardHTML).join('')}</div></section>`;
    // textContent is used so that typed search text is never treated as HTML.
    content.querySelector('h2').textContent = state.query
      ? `Results for "${state.query}" (${list.length})`
      : `${names[state.view]}${state.filter === 'All' ? '' : ': ' + state.filter}`;

    if (!list.length) {
      const message = state.view === 'mylist' && !state.myList.length
        ? 'Your list is empty. Press + on any title to save it here.'
        : 'No titles match. Try another search or category.';
      content.querySelector('.grid').outerHTML = `<p class="empty">${message}</p>`;
    }
  }
  updateListButtons();
}

function renderHero() {
  const movie = findMovie(FEATURED[state.heroIndex]);
  setBackdrop($('#heroBg'), movie);
  $('#heroTitle').textContent = movie.title;
  $('#heroMeta').innerHTML = `<span class="star">★ ${movie.rating.toFixed(1)}</span><span>${movie.year}</span><span>${movie.genre.join(' • ')}</span>`;
  $('#heroDesc').textContent = movie.description;
  $('#heroDots').innerHTML = FEATURED.map((id, i) =>
    `<button class="${i === state.heroIndex ? 'active' : ''}" data-hero="${i}" aria-label="Show ${findMovie(id).title}"></button>`).join('');

  // Restart the fade-in animation
  const box = $('#heroContent');
  box.classList.remove('animate');
  void box.offsetWidth;
  box.classList.add('animate');
  updateListButtons();
}

function renderFilters() {
  $('#filters').innerHTML = FILTERS.map(name =>
    `<button class="chip ${name === state.filter ? 'active' : ''}" data-filter="${name}" aria-pressed="${name === state.filter}">${name}</button>`).join('');
}

/* ---------- 6. Modal (details and player) ---------- */
// play = true shows the video, play = false shows the picture and description.
function openModal(id, play) {
  const movie = findMovie(id);
  if ($('#modal').hidden) lastFocused = document.activeElement;
  state.openId = movie.id;

  const media = $('#modalMedia');
  media.style.backgroundImage = '';
  media.innerHTML = '';

  if (play) {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.loop = true;
    video.poster = backdropOf(movie);
    video.src = movie.trailer || DEMO_VIDEO;
    video.onerror = () => {
      media.innerHTML = '<p class="video-error">The demo video could not load. Check your internet connection.</p>';
    };
    media.append(video);
    media.insertAdjacentHTML('beforeend', '<span class="demo-label">Demo clip, not the real trailer</span>');
  } else {
    setBackdrop(media, movie);
  }

  $('#modalTitle').textContent = movie.title;
  $('#modalMeta').innerHTML = `<span class="star">★ ${movie.rating.toFixed(1)}</span><span>${movie.year}</span><span>${movie.genre.join(' • ')}</span><span>${movie.type === 'tv' ? 'TV Show' : 'Movie'}</span>`;
  $('#modalDesc').textContent = movie.description;
  $('#modalPlay').hidden = play;
  $('#modal').hidden = false;
  document.body.classList.add('locked');
  updateListButtons();
  $('#modalClose').focus();
}

function closeModal() {
  $('#modal').hidden = true;
  $('#modalMedia').innerHTML = ''; // removing the video also stops the sound
  document.body.classList.remove('locked');
  state.openId = null;
  if (lastFocused && lastFocused.isConnected) lastFocused.focus();
}

/* ---------- 7. Navigation and search ---------- */
function goTo(view) {
  state.view = view;
  state.filter = 'All';
  state.query = '';
  $('#searchInput').value = '';
  $('#search').classList.remove('open');
  document.querySelectorAll('.nav-link').forEach(link =>
    link.classList.toggle('active', link.dataset.view === view));
  renderFilters();
  renderContent();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeProfile() {
  $('#profileMenu').hidden = true;
  $('#avatar').setAttribute('aria-expanded', 'false');
}

/* ---------- 8. Events ---------- */
// One click listener handles all buttons, including ones created later
// (this is called "event delegation").
document.addEventListener('click', event => {
  const target = event.target.closest('button, a');
  if (!event.target.closest('.profile')) closeProfile();
  if (!target) {
    if (event.target.id === 'modal') closeModal(); // click on the dark area
    return;
  }

  const { action, id, view, filter, scroll, hero } = target.dataset;

  if (action === 'play') openModal(id, true);
  else if (action === 'info') openModal(id, false);
  else if (action === 'list') toggleList(Number(id));
  else if (view) { event.preventDefault(); closeProfile(); goTo(view); }
  else if (filter) { state.filter = filter; renderFilters(); renderContent(); }
  else if (scroll) {
    const track = target.parentElement.querySelector('.track');
    track.scrollBy({ left: Number(scroll) * track.clientWidth * 0.85, behavior: 'smooth' });
  }
  else if (hero !== undefined) { state.heroIndex = Number(hero); renderHero(); }
});

$('#heroPlay').addEventListener('click', () => openModal(FEATURED[state.heroIndex], true));
$('#heroInfo').addEventListener('click', () => openModal(FEATURED[state.heroIndex], false));
$('#heroList').addEventListener('click', () => toggleList(FEATURED[state.heroIndex]));
$('#modalPlay').addEventListener('click', () => openModal(state.openId, true));
$('#modalList').addEventListener('click', () => toggleList(state.openId));
$('#modalClose').addEventListener('click', closeModal);

$('#clearList').addEventListener('click', () => {
  state.myList = [];
  saveList();
  closeProfile();
  renderContent();
  showToast('My List cleared');
});

$('#avatar').addEventListener('click', () => {
  const menu = $('#profileMenu');
  menu.hidden = !menu.hidden;
  $('#avatar').setAttribute('aria-expanded', String(!menu.hidden));
});

$('#searchToggle').addEventListener('click', () => {
  const open = $('#search').classList.toggle('open');
  if (open) $('#searchInput').focus();
  else {
    $('#searchInput').value = '';
    state.query = '';
    renderContent();
  }
});

// Filters the titles on every key press.
$('#searchInput').addEventListener('input', event => {
  state.query = event.target.value.trim().toLowerCase();
  renderContent();
  window.scrollTo({ top: 0 });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!$('#modal').hidden) closeModal();
    closeProfile();
  }
  // Keep the Tab key inside the open modal
  if (event.key === 'Tab' && !$('#modal').hidden) {
    const items = [...$('.modal-box').querySelectorAll('button:not([hidden]), video')];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

// If a poster link breaks, swap in generated artwork.
// ("error" events do not bubble, so we listen during the capture phase.)
document.addEventListener('error', event => {
  const img = event.target;
  if (img.tagName === 'IMG' && !img.dataset.failed) {
    img.dataset.failed = 'true';
    img.src = makeArt(findMovie(img.dataset.id), false);
  }
}, true);

window.addEventListener('scroll', () => {
  $('#navbar').classList.toggle('scrolled', window.scrollY > 40);
});

// Change the featured banner every 8 seconds, unless the visitor is using it.
setInterval(() => {
  const busy = !$('#modal').hidden || $('#hero').hidden || $('#hero').matches(':hover, :focus-within');
  if (busy || document.hidden) return;
  state.heroIndex = (state.heroIndex + 1) % FEATURED.length;
  renderHero();
}, 8000);

/* ---------- 9. Start the app ---------- */
renderFilters();
renderHero();
renderContent();
