import { GAME_CONFIG, CHAPTERS } from './data.js';
import { PixelWorld } from './world.js';
import { SoundManager, VoicePlayer } from './audio.js';
import { PixelFireworks } from './fireworks.js';

// ============================================================================
// СОБИРАЕМ ВСЕ МОМЕНТЫ ДЛЯ СТАТИСТИКИ И ФИНАЛЬНОГО КОЛЛАЖА
// ============================================================================
const allPhotos = [];
let totalMoments = 0;
for (const ch of CHAPTERS) {
  for (const item of ch.items) {
    totalMoments++;
    if (item.type === 'image') allPhotos.push(item.src);
  }
}

const sound = new SoundManager(GAME_CONFIG.playlist);
const fireworks = new PixelFireworks(document.getElementById('fireworks-canvas'));

const screens = {
  gift: document.getElementById('screen-gift'),
  title: document.getElementById('screen-title'),
  map: document.getElementById('screen-map'),
  finale: document.getElementById('screen-finale'),
};

const modals = {
  deck: document.getElementById('modal-deck'),
  lock: document.getElementById('modal-lock'),
};

// Static config labels
document.getElementById('gift-tag-to').textContent = GAME_CONFIG.giftTag.to;
document.getElementById('gift-tag-from').textContent = GAME_CONFIG.giftTag.from;
document.getElementById('title-subtitle').textContent = GAME_CONFIG.titleSubtitle;
document.getElementById('hud-duo-label').textContent = `${GAME_CONFIG.duo.partner1.name} • ${GAME_CONFIG.duo.partner2.name}`;
document.getElementById('title-meta').textContent = `загружено ${totalMoments} моментов • ${CHAPTERS.length} глав`;

const deckVoicePlayer = new VoicePlayer(
  document.getElementById('deck-voice-bar'),
  document.getElementById('deck-voice-play'),
  document.getElementById('deck-voice-label'),
  document.getElementById('deck-voice-wave'),
  document.getElementById('deck-voice-time'),
  {
    onPlay: () => {
      const v = polaroidMedia.querySelector('video');
      if (v && !v.paused) v.pause();
      sound.suspendForMedia();
    },
    onStop: () => sound.resumeAfterMedia(),
  }
);

// World canvas
const canvas = document.getElementById('world-canvas');
let activeChapterIdx = 0;
let deckOrder = [];
let deckCursor = 0;
let bannerTimer = null;
let countdownTimer = null;
let letterTypingTimer = null;

const world = new PixelWorld(canvas, GAME_CONFIG, CHAPTERS, {
  onArriveStop: (stopIdx) => {
    updateMapHud();
    if (stopIdx >= 1 && stopIdx <= CHAPTERS.length) showChapterBanner(stopIdx - 1);
  },
  onOpenChapter: (chIdx) => openMonthDeck(chIdx),
  onOpenFinale: () => tryOpenFinale(),
  onFlyoverTick: (progress) => handleFlyoverTick(progress),
  onEasterEgg: (type) => sound.playEasterEgg(type),
});
world.start();

function showScreen(name) {
  Object.entries(screens).forEach(([k, el]) => el.classList.toggle('screen--active', k === name));
}

// ============================================================================
// ЭКРАН 1: ПОДАРОК
// ============================================================================
const giftBtn = document.getElementById('gift-box-btn');
const pixelGift = document.getElementById('pixel-gift');
const giftRays = document.getElementById('gift-rays');
const giftHint = document.getElementById('gift-hint');

let giftOpened = false;
giftBtn.addEventListener('click', () => {
  if (giftOpened) return;
  giftOpened = true;
  sound.playGiftOpen();
  sound.startMusic();
  giftHint.textContent = 'открываем...';
  pixelGift.classList.add('pixel-gift--opening');
  giftRays.classList.add('gift-rays--burst');

  setTimeout(() => pixelGift.classList.add('pixel-gift--opened'), 360);
  setTimeout(() => {
    world.setMode('title');
    showScreen('title');
  }, 1050);
});

// ============================================================================
// ЭКРАН 2: ГЛАВНЫЙ ЭКРАН И МИНИ-ПЛЕЕР
// ============================================================================
const btnSoundTitle = document.getElementById('btn-sound-title');
const btnSoundMap = document.getElementById('btn-sound-map');
const btnMusicToggle = document.getElementById('btn-music-toggle');
const miniPlayerTitle = document.getElementById('mini-player-title');

function syncSoundButtons() {
  btnSoundTitle.textContent = sound.enabled ? '🔊 ЗВУК: ВКЛ' : '🔇 ЗВУК: ВЫКЛ';
  btnSoundMap.textContent = sound.enabled ? '🔊' : '🔇';
  btnMusicToggle.textContent = sound.musicPlaying ? '❚❚' : '▶';
  const track = sound.getCurrentTrack();
  miniPlayerTitle.textContent = track ? track.title : 'Музыка';
}

sound.onTrackChange(() => syncSoundButtons());
syncSoundButtons();

btnSoundTitle.addEventListener('click', () => { sound.toggle(); syncSoundButtons(); });
btnSoundMap.addEventListener('click', () => { sound.toggle(); syncSoundButtons(); });
btnMusicToggle.addEventListener('click', () => { sound.toggleMusic(); syncSoundButtons(); });

document.getElementById('btn-start').addEventListener('click', () => {
  sound.playClick();
  world.setMode('map');
  showScreen('map');
  buildHudChapters();
  updateMapHud();
  if (window.innerWidth < 680) {
    document.getElementById('hud-progress').classList.add('hud-progress--collapsed');
  }
});

// ============================================================================
// ЭКРАН 3: HUD КАРТЫ
// ============================================================================
const hudProgress = document.getElementById('hud-progress');
const hudMonthsGrid = document.getElementById('hud-months-grid');
const hudChaptersCount = document.getElementById('hud-chapters-count');
const btnPrevStop = document.getElementById('btn-prev-stop');
const btnOpenChest = document.getElementById('btn-open-chest');
const btnNextStop = document.getElementById('btn-next-stop');
const chapterBanner = document.getElementById('chapter-banner');

document.getElementById('hud-progress-toggle').addEventListener('click', () => {
  sound.playClick();
  hudProgress.classList.toggle('hud-progress--collapsed');
});

function buildHudChapters() {
  hudMonthsGrid.innerHTML = '';
  CHAPTERS.forEach((ch, idx) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'hud-month-chip';
    chip.textContent = ch.shortName;
    chip.addEventListener('click', () => {
      sound.playClick();
      world.goToStop(idx + 1, false);
      updateMapHud();
      if (window.innerWidth < 680) hudProgress.classList.add('hud-progress--collapsed');
    });
    hudMonthsGrid.appendChild(chip);
  });
}

function updateMapHud() {
  const stop = world.currentStop;
  const total = CHAPTERS.length;

  let doneCount = 0;
  Array.from(hudMonthsGrid.children).forEach((chip, idx) => {
    const isDone = world.completedChapters.has(idx);
    if (isDone) doneCount++;
    chip.classList.toggle('hud-month-chip--done', isDone);
    chip.classList.toggle('hud-month-chip--current', stop === idx + 1);
  });
  hudChaptersCount.textContent = `${doneCount}/${total}`;

  btnPrevStop.hidden = stop <= 0;

  if (stop === 0) {
    btnOpenChest.hidden = true;
    btnNextStop.hidden = false;
    btnNextStop.textContent = `▶ В ПУТЬ: ${CHAPTERS[0].shortName}`;
  } else if (stop >= 1 && stop <= total) {
    const ch = CHAPTERS[stop - 1];
    btnOpenChest.hidden = false;
    btnOpenChest.textContent = `📦 ОТКРЫТЬ ${ch.name}`;
    btnNextStop.hidden = false;
    btnNextStop.textContent = stop < total ? `ДАЛЬШЕ: ${CHAPTERS[stop].shortName} ▶` : '🎁 К ФИНАЛУ ▶';
  } else {
    btnOpenChest.hidden = false;
    btnOpenChest.textContent = '🎁 ОТКРЫТЬ ПОСЛЕДНИЙ ПОДАРОК';
    btnNextStop.hidden = true;
  }
}

function showChapterBanner(chIdx) {
  const ch = CHAPTERS[chIdx];
  document.getElementById('chapter-banner-num').textContent = `ГЛАВА ${chIdx + 1}`;
  document.getElementById('chapter-banner-month').textContent = `${ch.name} ${ch.year}`;
  document.getElementById('chapter-banner-sub').textContent = ch.title;

  chapterBanner.classList.add('chapter-banner--show');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => chapterBanner.classList.remove('chapter-banner--show'), 2300);
}

btnPrevStop.addEventListener('click', () => { sound.playClick(); world.goToStop(world.currentStop - 1, false); updateMapHud(); });
btnNextStop.addEventListener('click', () => { sound.playClick(); world.goToStop(world.currentStop + 1, false); updateMapHud(); });
btnOpenChest.addEventListener('click', () => {
  const stop = world.currentStop;
  if (stop >= 1 && stop <= CHAPTERS.length) openMonthDeck(stop - 1);
  else if (stop === CHAPTERS.length + 1) tryOpenFinale();
});
document.getElementById('btn-overview').addEventListener('click', () => {
  sound.playClick();
  hudProgress.classList.toggle('hud-progress--collapsed');
});

// ============================================================================
// МОДАЛКА: АНИМИРОВАННАЯ СТОПКА ФОТО И ВИДЕО ПО МЕСЯЦАМ (В ПЕРЕМЕШКУ!)
// ============================================================================
const polaroidCard = document.getElementById('polaroid-card');
const polaroidMedia = document.getElementById('polaroid-media');
const polaroidCaption = document.getElementById('polaroid-caption');
const polaroidDate = document.getElementById('polaroid-date');
const polaroidCounter = document.getElementById('polaroid-counter');
const deckDots = document.getElementById('deck-dots');
const btnDeckPrev = document.getElementById('btn-deck-prev');
const btnDeckNext = document.getElementById('btn-deck-next');
const btnDeckShuffle = document.getElementById('btn-deck-shuffle');
const btnReact = document.getElementById('btn-polaroid-react');

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function openMonthDeck(chIdx) {
  activeChapterIdx = chIdx;
  const ch = CHAPTERS[chIdx];
  sound.playChestOpen();
  world.markChapterDone(chIdx);
  updateMapHud();

  document.getElementById('deck-month-title').textContent = ch.name;
  document.getElementById('deck-year').textContent = ch.year;
  document.getElementById('deck-note').textContent = ch.note;

  deckVoicePlayer.load(ch.voice);

  // Shuffle order if multiple items so memories pop up playfully!
  const indices = ch.items.map((_, i) => i);
  deckOrder = ch.items.length > 1 ? shuffleArray(indices) : indices;
  deckCursor = 0;

  btnDeckShuffle.hidden = ch.items.length <= 1;
  btnDeckPrev.hidden = ch.items.length <= 1;
  btnDeckNext.hidden = ch.items.length <= 1;

  modals.deck.hidden = false;
  renderDeckCard('shuffle');
}

function renderDeckCard(animType = 'next') {
  const ch = CHAPTERS[activeChapterIdx];
  const item = ch.items[deckOrder[deckCursor]];

  // Trigger fly-in / shuffle animation
  polaroidCard.classList.remove('polaroid-card--fly-next', 'polaroid-card--fly-prev', 'polaroid-card--shuffle');
  void polaroidCard.offsetWidth;
  polaroidCard.classList.add(
    animType === 'prev' ? 'polaroid-card--fly-prev'
    : animType === 'shuffle' ? 'polaroid-card--shuffle'
    : 'polaroid-card--fly-next'
  );

  // Stop any playing video first
  const oldVid = polaroidMedia.querySelector('video');
  if (oldVid) oldVid.pause();

  polaroidMedia.classList.remove('polaroid-media--circle');
  polaroidMedia.innerHTML = '';

  if (item.type === 'video') {
    const vid = document.createElement('video');
    vid.src = item.src;
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = 'metadata';
    // Automatically pause background music while video plays, and resume after
    vid.addEventListener('play', () => {
      deckVoicePlayer.stop();
      sound.suspendForMedia();
    });
    vid.addEventListener('pause', () => sound.resumeAfterMedia());
    vid.addEventListener('ended', () => sound.resumeAfterMedia());
    // Automatically detect square Telegram circle videos!
    vid.addEventListener('loadedmetadata', () => {
      if (vid.videoWidth && vid.videoHeight && Math.abs(vid.videoWidth - vid.videoHeight) < 40) {
        polaroidMedia.classList.add('polaroid-media--circle');
      }
    });
    polaroidMedia.appendChild(vid);
  } else {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || '';
    polaroidMedia.appendChild(img);
  }

  polaroidCaption.textContent = item.caption || '';
  polaroidDate.textContent = item.tag || `${ch.name} ${ch.year}`;
  polaroidCounter.textContent = `${deckCursor + 1} / ${deckOrder.length}`;

  // Progress dots
  deckDots.innerHTML = '';
  if (deckOrder.length > 1) {
    deckOrder.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'deck-dot' + (idx === deckCursor ? ' deck-dot--active' : '');
      dot.addEventListener('click', () => {
        const dir = idx >= deckCursor ? 'next' : 'prev';
        deckCursor = idx;
        sound.playPageFlip();
        renderDeckCard(dir);
      });
      deckDots.appendChild(dot);
    });
  }
}

btnDeckNext.addEventListener('click', () => {
  deckCursor = (deckCursor + 1) % deckOrder.length;
  sound.playPageFlip();
  renderDeckCard('next');
});

btnDeckPrev.addEventListener('click', () => {
  deckCursor = (deckCursor - 1 + deckOrder.length) % deckOrder.length;
  sound.playPageFlip();
  renderDeckCard('prev');
});

btnDeckShuffle.addEventListener('click', () => {
  deckOrder = shuffleArray(deckOrder);
  deckCursor = 0;
  sound.playShuffle();
  renderDeckCard('shuffle');
});

document.getElementById('btn-deck-to-map').addEventListener('click', () => closeModal('deck'));

// Fun friendship reaction burst (🔥 ✨ 🎉)
btnReact.addEventListener('click', () => {
  sound.playReactPop();
  const rect = btnReact.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const icons = ['🔥', '✨', '🎉', '⚡', '🤝'];
  for (let i = 0; i < 11; i++) {
    const el = document.createElement('span');
    el.className = 'floating-spark';
    el.textContent = icons[i % icons.length];
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 125}px`);
    el.style.setProperty('--dy', `${-60 - Math.random() * 85}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }
});

// Touch swipe on Polaroid card for mobile
let touchStartX = 0;
polaroidCard.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
polaroidCard.addEventListener('touchend', (e) => {
  if (deckOrder.length <= 1) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) {
    if (dx < 0) btnDeckNext.click();
    else btnDeckPrev.click();
  }
}, { passive: true });

function closeModal(name) {
  sound.playClick();
  modals[name].hidden = true;
  if (name === 'deck') {
    deckVoicePlayer.stop();
    const v = polaroidMedia.querySelector('video');
    if (v) v.pause();
    sound.resumeAfterMedia();
  } else if (name === 'lock') {
    clearInterval(countdownTimer);
  }
}

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', () => closeModal(el.dataset.closeModal));
});

// ============================================================================
// ФИНАЛ И ТАЙМЕР ДО 01.01.2027 00:00
// ============================================================================
const lockCountdownEl = document.getElementById('lock-countdown');
const btnPreviewUnlock = document.getElementById('btn-preview-unlock');

function isFinaleUnlocked() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('preview') === '1') return true;
  return Date.now() >= new Date(GAME_CONFIG.unlockDateISO).getTime();
}

function updateCountdownText() {
  const diff = Math.max(0, new Date(GAME_CONFIG.unlockDateISO).getTime() - Date.now());
  if (diff === 0) {
    closeModal('lock');
    startFinaleSequence();
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  lockCountdownEl.textContent = `${days} ДН ${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function tryOpenFinale() {
  sound.playGiftOpen();
  if (isFinaleUnlocked()) {
    startFinaleSequence();
  } else {
    updateCountdownText();
    clearInterval(countdownTimer);
    countdownTimer = setInterval(updateCountdownText, 1000);
    btnPreviewUnlock.hidden = !GAME_CONFIG.allowPreviewUnlock;
    modals.lock.hidden = false;
  }
}

btnPreviewUnlock.addEventListener('click', () => {
  closeModal('lock');
  startFinaleSequence();
});

// ============================================================================
// ПОСЛЕДОВАТЕЛЬНОСТЬ ФИНАЛА (5 ЭТАПОВ)
// ============================================================================
const finaleStages = {
  flyover: document.getElementById('finale-flyover'),
  collage: document.getElementById('finale-collage'),
  stats: document.getElementById('finale-stats'),
  letter: document.getElementById('finale-letter'),
  credits: document.getElementById('finale-credits'),
};

function showFinaleStage(name) {
  Object.entries(finaleStages).forEach(([k, el]) => { el.hidden = k !== name; });
}

function startFinaleSequence() {
  showScreen('finale');
  fireworks.start();
  startFlyoverStage();
}

// Stage 1: Map Flyover
const flyoverPolaroid = document.getElementById('flyover-polaroid');
let lastFlyoverIdx = -1;

function startFlyoverStage() {
  document.getElementById('flyover-title').textContent = GAME_CONFIG.finale.flyoverTitle;
  lastFlyoverIdx = -1;
  flyoverPolaroid.hidden = true;
  showFinaleStage('flyover');
  world.setMode('flyover');
}

function handleFlyoverTick(progress) {
  if (allPhotos.length === 0) return;
  const idx = Math.min(allPhotos.length - 1, Math.floor(progress * allPhotos.length));
  if (idx !== lastFlyoverIdx) {
    lastFlyoverIdx = idx;
    flyoverPolaroid.innerHTML = `<img src="${allPhotos[idx]}" alt="" />`;
    flyoverPolaroid.hidden = false;
    flyoverPolaroid.style.transform = `rotate(${idx % 2 === 0 ? -4 : 4}deg)`;
  }
}

document.getElementById('btn-flyover-next').addEventListener('click', () => { sound.playClick(); startCollageStage(); });

// Stage 2: Star Photo Collage (Friendship!)
function startCollageStage() {
  showFinaleStage('collage');
  const container = document.getElementById('star-container');
  container.innerHTML = '';

  const pointsCount = 20;
  for (let i = 0; i < pointsCount; i++) {
    const angle = (i / pointsCount) * Math.PI * 2 - Math.PI / 2;
    // 5-pointed star radius modulation
    const r = i % 2 === 0 ? 44 : 24;
    const leftPct = 50 + Math.cos(angle) * r;
    const topPct = 50 + Math.sin(angle) * r;

    const src = allPhotos[i % allPhotos.length];
    const card = document.createElement('div');
    card.className = 'star-photo';
    card.style.left = `${leftPct}%`;
    card.style.top = `${topPct}%`;
    card.style.setProperty('--rot', `${((i * 19) % 18) - 9}deg`);
    card.innerHTML = `<img src="${src}" alt="" />`;
    container.appendChild(card);

    setTimeout(() => card.classList.add('star-photo--in'), 75 * i);
  }
}

document.getElementById('btn-collage-next').addEventListener('click', () => { sound.playClick(); startStatsStage(); });

// Stage 3: Friendship Stats
function startStatsStage() {
  showFinaleStage('stats');
  const grid = document.getElementById('stats-grid');
  grid.innerHTML = '';

  const s = GAME_CONFIG.finale.stats;
  const items = [
    { num: s.yearsCount, label: s.yearsLabel },
    { num: totalMoments, label: s.momentsLabel },
    { num: CHAPTERS.length, label: s.chaptersLabel },
    { num: 1, label: s.duoLabel },
  ];

  items.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'stat-item';
    div.innerHTML = `<div class="stat-item__num">${it.num}</div><div class="stat-item__label">${it.label}</div>`;
    grid.appendChild(div);
    setTimeout(() => div.classList.add('stat-item--in'), 260 * idx);
  });
}

document.getElementById('btn-stats-next').addEventListener('click', () => { sound.playClick(); startLetterStage(); });

// Stage 4: Final Letter from Semen to Sonya
function startLetterStage() {
  showFinaleStage('letter');
  document.getElementById('letter-title').textContent = GAME_CONFIG.finale.letterTitle;

  const textEl = document.getElementById('letter-text');
  textEl.textContent = '';
  const fullText = GAME_CONFIG.finale.letterText;
  let pos = 0;
  clearInterval(letterTypingTimer);
  letterTypingTimer = setInterval(() => {
    pos += 3;
    textEl.textContent = fullText.slice(0, pos);
    if (pos >= fullText.length) clearInterval(letterTypingTimer);
  }, 24);
}

document.getElementById('btn-letter-next').addEventListener('click', () => {
  sound.playClick();
  clearInterval(letterTypingTimer);
  startCreditsStage();
});

// Stage 5: Credits
function startCreditsStage() {
  showFinaleStage('credits');
  const box = document.getElementById('credits-box');
  box.innerHTML = '';

  GAME_CONFIG.finale.credits.forEach((c, idx) => {
    const row = document.createElement('div');
    row.className = 'credit-row';
    row.innerHTML = `<div class="credit-row__role">${c.role}</div><div class="credit-row__value">${c.value}</div>`;
    box.appendChild(row);
    setTimeout(() => row.classList.add('credit-row--in'), 320 * idx);
  });
}

document.getElementById('btn-replay').addEventListener('click', () => {
  sound.playClick();
  fireworks.stop();
  world.setMode('map');
  showScreen('map');
  updateMapHud();
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (!modals.deck.hidden) {
    if (e.key === 'Escape') closeModal('deck');
    if (e.key === 'ArrowRight' && !btnDeckNext.hidden) btnDeckNext.click();
    if (e.key === 'ArrowLeft' && !btnDeckPrev.hidden) btnDeckPrev.click();
    return;
  }
  if (!modals.lock.hidden) {
    if (e.key === 'Escape') closeModal('lock');
    return;
  }
  if (screens.map.classList.contains('screen--active')) {
    if (e.key === 'ArrowRight') btnNextStop.click();
    if (e.key === 'ArrowLeft' && !btnPrevStop.hidden) btnPrevStop.click();
    if (e.key === 'Enter' && !btnOpenChest.hidden) btnOpenChest.click();
  }
});
