const audio = document.querySelector('#audio');
const tracks = [...document.querySelectorAll('[data-track]')];
let selection = 0;

for (const button of tracks) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const current = ++selection;
    const time = audio.ended ? 0 : audio.currentTime;
    const playing = !audio.paused;
    for (const item of tracks) item.setAttribute('aria-pressed', String(item === button));
    audio.src = './media/' + button.dataset.track + '.wav';
    audio.addEventListener('loadedmetadata', () => {
      if (current === selection) audio.currentTime = Math.min(time, audio.duration);
    }, {once: true});
    audio.load();
    if (playing) audio.play().catch(() => {});
  });
}

document.querySelector('#play').addEventListener('click', event => {
  if (location.protocol === 'file:') {
    event.preventDefault();
    document.querySelector('#local-help').showModal();
  }
});

const castNav = document.querySelector('.cast-nav');
const tabs = Array.from(castNav.querySelectorAll('a'));
castNav.setAttribute('role', 'tablist');

function showCharacter(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(tab.hash.slice(1));
    panel.hidden = !active;
    if (active) panel.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
  }
}

for (const [index, tab] of tabs.entries()) {
  const panel = document.getElementById(tab.hash.slice(1));
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showCharacter(tab);
    if (location.protocol !== 'file:') history.replaceState(null, '', tab.hash);
  });
  tab.addEventListener('keydown', event => {
    const targets = {ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1};
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = tabs[targets[event.key]];
    next.focus();
    next.click();
  });
}

function readFragment() {
  const tab = tabs.find(item => item.hash === location.hash);
  if (tab) showCharacter(tab);
  if (location.hash === '#boat') document.getElementById('boat').open = true;
}
showCharacter(tabs[0]);
readFragment();
window.addEventListener('hashchange', readFragment);

const viewer = document.getElementById('art-view');
const fullImage = document.getElementById('art-view-image');
for (const link of document.querySelectorAll('[data-enlarge]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    const caption = link.parentElement.querySelector('figcaption').textContent;
    const subject = link.closest('.cast-panel')?.querySelector('h3').textContent;
    document.getElementById('art-view-title').textContent = subject ? subject + ' · ' + caption : caption;
    document.getElementById('art-source').href = link.href;
    fullImage.alt = link.querySelector('img').alt;
    fullImage.src = link.href;
    viewer.showModal();
  });
}
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const box = viewer.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
});
