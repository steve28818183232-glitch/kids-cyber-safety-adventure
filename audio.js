/**
 * audio.js
 * 100% 原創 Web Audio API 合成音效 + Web Speech API 國語語音朗讀模組
 * 無需外部音檔，完全無版權疑慮。
 */
(function (global) {
  'use strict';

  var audioCtx = null;
  var soundEnabled = true;
  var autoReadEnabled = false;
  var preferredVoice = null;

  function ensureContext() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function tone(freq, duration, type, volume, startOffset, endFreq) {
    var ctx = ensureContext();
    if (!ctx) return;
    var now = ctx.currentTime + (startOffset || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    tone(660, 0.06, 'triangle', 0.1, 0, 880);
  }

  function playNotify() {
    tone(784, 0.12, 'sine', 0.14, 0);
    tone(1046.5, 0.18, 'sine', 0.14, 0.11);
  }

  function playPopup() {
    tone(420, 0.1, 'triangle', 0.13, 0, 740);
    tone(740, 0.12, 'sine', 0.1, 0.09, 580);
  }

  function playStarCatch() {
    tone(880, 0.09, 'sine', 0.14, 0, 1320);
  }

  function playSafeStar() {
    tone(523.25, 0.12, 'triangle', 0.15, 0);
    tone(659.25, 0.12, 'triangle', 0.15, 0.11);
    tone(783.99, 0.14, 'triangle', 0.15, 0.22);
    tone(1046.5, 0.28, 'sine', 0.17, 0.34);
  }

  function playGameOver() {
    // 卡通感「糟糕！」下滑音效（趣味提醒，不嚇人）
    tone(392, 0.18, 'sawtooth', 0.1, 0, 349);
    tone(349, 0.18, 'sawtooth', 0.1, 0.19, 311);
    tone(293.66, 0.35, 'triangle', 0.14, 0.38, 196);
  }

  function playVictory() {
    var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    var times = [0, 0.12, 0.24, 0.36, 0.54, 0.68];
    var durs = [0.11, 0.11, 0.11, 0.16, 0.12, 0.42];
    for (var i = 0; i < notes.length; i++) {
      tone(notes[i], durs[i], i === 5 ? 'sine' : 'triangle', 0.16, times[i]);
    }
  }

  // ===== Web Speech API 國語朗讀 =====
  function pickVoice() {
    if (!('speechSynthesis' in global)) return null;
    var voices = global.speechSynthesis.getVoices() || [];
    var zhTW = voices.find(function (v) {
      return /zh[-_]?TW/i.test(v.lang);
    });
    if (zhTW) return zhTW;
    var zhHant = voices.find(function (v) {
      return /zh[-_]?(HK|Hant)/i.test(v.lang);
    });
    if (zhHant) return zhHant;
    var anyZh = voices.find(function (v) {
      return /^zh/i.test(v.lang);
    });
    return anyZh || null;
  }

  if ('speechSynthesis' in global) {
    preferredVoice = pickVoice();
    global.speechSynthesis.onvoiceschanged = function () {
      preferredVoice = pickVoice();
    };
  }

  function stopSpeak() {
    if ('speechSynthesis' in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speak(text) {
    if (!text || !('speechSynthesis' in global)) return;
    stopSpeak();
    // 移除 emoji 與網址雜訊，讓小朋友聽起來清楚自然
    var clean = String(text)
      .replace(/https?:\/\/\S+/g, '這個網址')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;
    var utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'zh-TW';
    utter.rate = 0.92;
    utter.pitch = 1.06;
    var voice = preferredVoice || pickVoice();
    if (voice) utter.voice = voice;
    try {
      global.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  function maybeAutoSpeak(text) {
    if (autoReadEnabled) {
      speak(text);
    }
  }

  global.SoundFX = {
    playClick: playClick,
    playNotify: playNotify,
    playPopup: playPopup,
    playStarCatch: playStarCatch,
    playSafeStar: playSafeStar,
    playGameOver: playGameOver,
    playVictory: playVictory,
    speak: speak,
    stopSpeak: stopSpeak,
    maybeAutoSpeak: maybeAutoSpeak,
    isSoundEnabled: function () { return soundEnabled; },
    setSoundEnabled: function (val) { soundEnabled = !!val; },
    isAutoReadEnabled: function () { return autoReadEnabled; },
    setAutoReadEnabled: function (val) {
      autoReadEnabled = !!val;
      if (!autoReadEnabled) stopSpeak();
    }
  };
})(window);
