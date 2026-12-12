document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("start-button");
  const startMenu = document.getElementById("start-menu");

  startButton.addEventListener("click", () => {
    startMenu.classList.toggle("open");
  });

  // Close the menu whenever any item inside it is clicked
  startMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) startMenu.classList.remove("open");
  });

  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
      startMenu.classList.remove("open");
    }
  });
});

// ============================================================
// FUNDOS WINDOWS
// Programs open in fixed-size frames on the RIGHT side of the desktop, so the icons (left)
// and the taskbar (bottom) always stay visible and clickable.
//
// To add a program: put a line in APPS.  w / h = the window size.  label = the name on its taskbar button.
// Programs that are not built yet are not in APPS, so they show a "not installed" popup instead.
// "tab: true" means it opens as a full browser tab instead (good for games like the street).
// A program closes its own window by calling closeMe() (see the X button in Kidnapster).
// ============================================================
const APPS = {
  'kidnapster':     { label: 'Kidnapster',     w: 900, h: 700 },
  'downloads':      { label: 'Downloads',      w: 660, h: 460 },
  'funamp':         { label: 'FunAmp',         w: 340, h: 560 },
  'recycle-bin':    { label: 'Recycle Bin',    w: 700, h: 420 },
  'clown-mail':     { label: 'Clown Mail',     w: 820, h: 540 },
  'chat':           { label: 'Chat',           w: 460, h: 440 },
  'bbs':            { label: 'FunTerm',        w: 720, h: 560 },
  'clown-explorer': { label: 'Clown Explorer', w: 820, h: 620 },
  'street':         { label: 'Main Street',    tab: true }
};
const LABELS = { 'games': 'Games', 'webcam': 'Webcam' };

const frames = {};   // open windows: name -> { el: the frame, btn: its taskbar button }
let zTop = 100;

function openWindow(name) {
  document.getElementById('start-menu').classList.remove('open');
  if (name === 'debugger') { openDebugger(); return; }
  const app = APPS[name];
  if (!app) { notInstalled(name); return; }
  if (app.tab) { window.open(`programs/${name}/`, '_blank'); return; }
  if (frames[name]) { bringToFront(name); return; }       // already open: just bring it forward

  // each new window sits a little further up-left of the last one, still hugging the right side
  const n = Object.keys(frames).length;
  const right = 16 + n * 28, top = 16 + n * 28;
  const w = Math.max(300, Math.min(app.w, innerWidth - 230 - right));   // leave room for the icons
  const h = Math.max(300, Math.min(app.h, innerHeight - 50 - top - 8)); // leave room for the taskbar

  const el = document.createElement('iframe');
  el.className = 'app-frame';
  el.src = `programs/${name}/`;
  el.title = app.label;
  Object.assign(el.style, { right: right + 'px', top: top + 'px', width: w + 'px', height: h + 'px' });
  document.getElementById('window-container').appendChild(el);

  const btn = document.createElement('button');
  btn.className = 'task-btn';
  btn.innerHTML = '<img src="assets/icons/' + name + '.png" alt="" onerror="this.remove()"><span></span>';   // the program's icon, then its name
  btn.querySelector('span').textContent = app.label;
  btn.onclick = () => taskClick(name);
  document.getElementById('taskbar').appendChild(btn);

  frames[name] = { el, btn, loaded: false };
  el.addEventListener('load', () => { if (frames[name]) frames[name].loaded = true; });
  bringToFront(name);
}

function bringToFront(name) {
  const f = frames[name]; if (!f) return;
  f.el.style.display = 'block';
  f.el.style.zIndex = ++zTop;
  refreshTaskbar();
  try { f.el.contentWindow.focus(); } catch (e) {}
}

function closeWindow(name) {
  const f = frames[name]; if (!f) return;
  f.el.remove(); f.btn.remove();
  delete frames[name];
  refreshTaskbar();
}

// Taskbar button: show a hidden window, minimize the front one, or bring a buried one forward
function taskClick(name) {
  const f = frames[name];
  if (f.el.style.display === 'none') bringToFront(name);
  else if (+f.el.style.zIndex === zTop) { f.el.style.display = 'none'; refreshTaskbar(); }
  else bringToFront(name);
}

function refreshTaskbar() {
  const top = Math.max(0, ...Object.values(frames).filter(f => f.el.style.display !== 'none').map(f => +f.el.style.zIndex));
  Object.values(frames).forEach(f => f.btn.classList.toggle('active', f.el.style.display !== 'none' && +f.el.style.zIndex === top));
}

// A program asks to be closed (its X button sends this message)
addEventListener('message', (e) => {
  const m = e.data; if (!m) return;
  if (m.fundos === 'close') {
    for (const name in frames) if (frames[name].el.contentWindow === e.source) closeWindow(name);
  } else if (m.fundos === 'open') {
    // One program asks for another to be opened, with a job to do (e.g. Downloads: "play this song in FunAmp")
    openWindow(m.app);
    const f = frames[m.app]; if (!f) return;
    const send = () => f.el.contentWindow.postMessage({ fundos: 'launch', data: m.data }, '*');
    if (f.loaded) send(); else f.el.addEventListener('load', send, { once: true });
  }
});

// Clicking inside a window brings it to the front (clicks inside a frame do not reach this page, but focus does)
addEventListener('blur', () => setTimeout(() => {
  const a = document.activeElement;
  for (const name in frames) if (frames[name].el === a) bringToFront(name);
}, 0));

// Programs that are not built yet
function notInstalled(name) {
  if (document.getElementById('fake-dialog')) return;
  const d = document.createElement('div');
  d.id = 'fake-dialog';
  d.innerHTML = '<div class="fd-title">fundOS</div><div class="fd-body"></div><button>OK</button>';
  d.querySelector('.fd-body').textContent = 'Cannot find "' + (LABELS[name] || name) + '". This program is not installed yet.';
  d.querySelector('button').onclick = () => d.remove();
  document.body.appendChild(d);
  d.querySelector('button').focus();
}


// ============================================================
// THE CLOCK (bottom right of the taskbar)
// For now it shows the real time of day. When the game has its own clock (day, night, the moon),
// change gameTime() to return that instead and the taskbar clock follows.
// ============================================================
function gameTime() { return new Date(); }

function drawClock() {
  const clock = document.getElementById('clock'); if (!clock) return;
  const d = gameTime(), h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
  clock.textContent = ((h % 12) || 12) + ':' + m + ' ' + (h < 12 ? 'AM' : 'PM');
}

// ============================================================
// THE MAIL BADGE
// A red number on the Clown Mail icon shows how many unread messages are waiting.
// When the number goes UP (new mail arrives from any program), the bulb horn honks.
// ============================================================
let lastUnread = null;

function unreadCount() {
  if (typeof MESSAGES === 'undefined') return 0;
  let s = {};
  try { s = JSON.parse(localStorage.getItem('blacksite.mail') || '{}'); } catch (e) {}
  // the starting messages are already waiting on a brand new desktop, even before Clown Mail is opened
  const starters = MESSAGES.filter(m => m.start); let changed = false;
  starters.forEach((m, i) => { if (!s[m.id]) { s[m.id] = { read: false, t: Date.now() - (starters.length - i) * 1000 }; changed = true; } });
  if (changed) { try { localStorage.setItem('blacksite.mail', JSON.stringify(s)); } catch (e) {} }
  return Object.keys(s).filter(id => MESSAGES.some(m => m.id === id) && !s[id].deleted && !s[id].read).length;
}

function updateBadge() {
  const img = document.querySelector('img[alt="Clown Mail"]'); if (!img) return;
  const icon = img.closest('.icon');
  let badge = icon.querySelector('.badge');
  if (!badge) { badge = document.createElement('span'); badge.className = 'badge'; icon.appendChild(badge); }
  const n = unreadCount();
  badge.textContent = n > 99 ? '99+' : n;
  badge.style.display = n ? 'flex' : 'none';
  if (lastUnread !== null && n > lastUnread) {          // new mail! (not on the first check when the page loads)
    badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop');
    try { const a = new Audio('assets/audio/bulb-horn-01.mp3'); a.volume = 0.6; a.play().catch(() => {}); } catch (e) {}
  }
  lastUnread = n;
}

document.addEventListener('DOMContentLoaded', () => {
  // the clock
  const clock = document.createElement('div'); clock.id = 'clock';
  document.getElementById('taskbar').appendChild(clock);
  drawClock(); setInterval(drawClock, 5000);
  // the mail badge needs the list of messages, which lives with Clown Mail
  const s = document.createElement('script');
  s.src = 'programs/clown-mail/messages.js';
  s.onload = () => { updateBadge(); setInterval(updateBadge, 3000); };
  document.head.appendChild(s);
});
// mail changes made inside any window (reading, deleting, new mail) update the badge straight away
addEventListener('storage', (e) => { if (e.key === 'blacksite.mail') updateBadge(); });
