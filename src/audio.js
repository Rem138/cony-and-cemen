// ============================================================================
// ЗВУКИ, ПЛЕЕР ТРЕКА (OG BUDA, TOXI$ — КРИТ) И ПЛЕЕР ГОЛОСОВЫХ
// ============================================================================

const CHILL_MELODY = [329.63, 392.0, 493.88, 587.33, 493.88, 440.0, 392.0, 329.63];

export class SoundManager {
  constructor(playlist = []) {
    this.enabled = true;
    this.ctx = null;
    this.playlist = playlist;
    this.trackIndex = 0;
    this.musicPlaying = false;
    this.bgAudio = null;
    this._synthTimer = null;
    this._synthStep = 0;
    this._onTrackChange = null;
    this._suspendedByMedia = false;
  }

  onTrackChange(cb) {
    this._onTrackChange = cb;
  }

  getCurrentTrack() {
    if (!this.playlist || this.playlist.length === 0) {
      return { title: 'OG Buda, Toxi$ — Крит', url: null };
    }
    return this.playlist[this.trackIndex % this.playlist.length];
  }

  _ensureCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.pauseMusic();
    } else if (this.musicPlaying) {
      this.playMusic();
    }
    return this.enabled;
  }

  toggleMusic() {
    this._suspendedByMedia = false;
    if (this.musicPlaying) {
      this.pauseMusic();
    } else {
      this.enabled = true;
      this.playMusic();
    }
    this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
    return this.musicPlaying;
  }

  suspendForMedia() {
    if (this.musicPlaying) {
      this._suspendedByMedia = true;
      this.musicPlaying = false;
      if (this.bgAudio) this.bgAudio.pause();
      if (this._synthTimer) {
        clearInterval(this._synthTimer);
        this._synthTimer = null;
      }
      this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
    }
  }

  resumeAfterMedia() {
    if (!this._suspendedByMedia || !this.enabled) return;
    this._suspendedByMedia = false;
    this.musicPlaying = true;
    if (this.bgAudio) {
      this.bgAudio.play().catch(() => {});
    } else {
      this.playMusic();
    }
    this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
  }

  startMusic() {
    if (!this.enabled) return;
    this.playMusic();
    this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
  }

  _startSynthFallback() {
    clearInterval(this._synthTimer);
    this._synthTimer = setInterval(() => {
      if (!this.enabled || !this.musicPlaying) return;
      const note = CHILL_MELODY[this._synthStep % CHILL_MELODY.length];
      this._tone(note, 0.55, 'sine', 0.028);
      this._synthStep++;
    }, 600);
  }

  playMusic() {
    if (!this.enabled) return;
    this.pauseMusic();
    this.musicPlaying = true;
    const track = this.getCurrentTrack();

    if (track && track.url) {
      if (!this.bgAudio) {
        this.bgAudio = new Audio(track.url);
        this.bgAudio.loop = true;
        this.bgAudio.volume = 0.18;
        this.bgAudio.addEventListener('error', () => {
          this.bgAudio = null;
          if (this.musicPlaying) this._startSynthFallback();
        });
      }
      this.bgAudio.volume = 0.18;
      this.bgAudio.play().catch(() => {
        this._startSynthFallback();
      });
    } else {
      this._startSynthFallback();
    }
  }

  pauseMusic() {
    this.musicPlaying = false;
    if (this.bgAudio) {
      this.bgAudio.pause();
    }
    if (this._synthTimer) {
      clearInterval(this._synthTimer);
      this._synthTimer = null;
    }
  }

  _tone(freq, duration, type = 'triangle', gainVal = 0.08, delay = 0) {
    if (!this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() { this._tone(540, 0.07, 'square', 0.035); }
  playGiftOpen() { [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this._tone(n, 0.28, 'triangle', 0.08, i * 0.09)); }
  playChestOpen() { [440, 554.37, 659.25, 880].forEach((n, i) => this._tone(n, 0.2, 'triangle', 0.065, i * 0.07)); }
  playPageFlip() { this._tone(380, 0.06, 'sine', 0.045); this._tone(520, 0.06, 'sine', 0.04, 0.04); }
  playShuffle() { [440, 587.33, 659.25].forEach((n, i) => this._tone(n, 0.09, 'triangle', 0.05, i * 0.05)); }
  playReactPop() { this._tone(660, 0.09, 'sine', 0.06); this._tone(920, 0.14, 'triangle', 0.06, 0.05); }

  playEasterEgg(type) {
    if (type === 'cat') {
      this._tone(740, 0.12, 'sine', 0.055);
      this._tone(920, 0.16, 'sine', 0.05, 0.09);
      this._tone(680, 0.18, 'sine', 0.04, 0.2);
    } else if (type === 'campfire') {
      this._tone(240, 0.05, 'triangle', 0.05);
      this._tone(360, 0.06, 'triangle', 0.045, 0.06);
      this._tone(520, 0.07, 'sine', 0.04, 0.13);
    } else {
      this._tone(880, 0.1, 'triangle', 0.05);
      this._tone(1046.5, 0.14, 'triangle', 0.05, 0.08);
    }
  }
}

export class VoicePlayer {
  constructor(barEl, playBtn, labelEl, waveEl, timeEl, hooks = {}) {
    this.barEl = barEl;
    this.playBtn = playBtn;
    this.labelEl = labelEl;
    this.waveEl = waveEl;
    this.timeEl = timeEl;
    this.hooks = hooks;
    this.audio = null;
    this.isPlaying = false;
    this.bars = [];

    this._buildWaveBars();
    this.playBtn.addEventListener('click', () => this.toggle());
  }

  _buildWaveBars() {
    this.waveEl.innerHTML = '';
    this.bars = [];
    const heights = [30, 55, 80, 45, 95, 65, 40, 85, 100, 60, 35, 75, 90, 50, 70, 85, 40, 60, 80, 45, 65, 35, 55, 75];
    for (const h of heights) {
      const span = document.createElement('span');
      span.className = 'voice-bar__bar';
      span.style.height = `${h}%`;
      this.waveEl.appendChild(span);
      this.bars.push(span);
    }
  }

  load(voiceConfig) {
    this.stop();
    if (!voiceConfig || !voiceConfig.enabled) {
      this.barEl.hidden = true;
      return;
    }
    this.barEl.hidden = false;
    this.labelEl.textContent = voiceConfig.label || 'ГОЛОСОВОЕ';
    this.timeEl.textContent = voiceConfig.duration || '0:10';

    const audio = new Audio();
    const s1 = document.createElement('source');
    s1.src = voiceConfig.url;
    s1.type = 'audio/mp4';
    audio.appendChild(s1);
    if (voiceConfig.fallbackUrl) {
      const s2 = document.createElement('source');
      s2.src = voiceConfig.fallbackUrl;
      s2.type = 'audio/ogg';
      audio.appendChild(s2);
    }
    audio.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(audio.duration)) {
        const mins = Math.floor(audio.duration / 60);
        const secs = Math.floor(audio.duration % 60);
        this.timeEl.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
      }
    });
    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      this._paintProgress(audio.currentTime / audio.duration);
    });
    audio.addEventListener('ended', () => this.stop());
    this.audio = audio;
  }

  _paintProgress(ratio) {
    const activeCount = Math.floor(ratio * this.bars.length);
    this.bars.forEach((b, idx) => {
      b.classList.toggle('voice-bar__bar--active', idx <= activeCount && ratio > 0);
    });
  }

  toggle() {
    if (this.isPlaying) this.stop();
    else this.play();
  }

  play() {
    if (!this.audio) return;
    this.isPlaying = true;
    this.playBtn.textContent = '❚❚';
    this.hooks.onPlay?.();
    this.audio.play().catch(() => this.stop());
  }

  stop() {
    const wasPlaying = this.isPlaying;
    this.isPlaying = false;
    this.playBtn.textContent = '▶';
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this._paintProgress(0);
    if (wasPlaying) this.hooks.onStop?.();
  }
}
