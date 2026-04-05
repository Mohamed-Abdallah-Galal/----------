

'use strict';



const MOODS = {
  happy: {
    label: 'Happy · سعيد',
    colors: ['#FFD700', '#FF8C00', '#FFF176'],
    animation: 'pulse',
    shape: 'circles',
    keywords: [
      'happy', 'joy', 'joyful', 'love', 'laugh', 'smile', 'fun', 'great',
      'wonderful', 'amazing', 'awesome', 'fantastic', 'good', 'nice', 'yay',
      'celebrate', 'celebration', 'pleased', 'delight', 'cheerful', 'gleeful',
      'elated', 'euphoric', 'jubilant', 'bliss', 'مبسوط', 'سعيد', 'فرح',
      'فرحان', 'بهجة', 'سرور', 'ضحك', 'حب', 'محبة', 'أحبك', 'رائع'
    ]
  },
  sad: {
    label: 'Sad · حزين',
    colors: ['#4A6FA5', '#8EA8C3', '#2C3E50'],
    animation: 'drift',
    shape: 'circles',
    keywords: [
      'sad', 'sadness', 'cry', 'tears', 'weep', 'miss', 'lonely', 'alone',
      'grief', 'grieve', 'sorrow', 'mourning', 'loss', 'heartbreak', 'broken',
      'hurt', 'pain', 'depressed', 'depression', 'hopeless', 'melancholy',
      'gloomy', 'unhappy', 'miserable', 'wretched', 'حزين', 'حزن', 'بكاء',
      'دموع', 'وحيد', 'ألم', 'أشتاق', 'اشتياق', 'فراق', 'وجع'
    ]
  },
  angry: {
    label: 'Angry · غاضب',
    colors: ['#C0392B', '#8B0000', '#E74C3C'],
    animation: 'pulse',
    shape: 'triangles',
    keywords: [
      'angry', 'anger', 'rage', 'furious', 'fury', 'mad', 'hate', 'hatred',
      'aggressive', 'aggression', 'violent', 'violence', 'livid', 'outrage',
      'infuriated', 'irate', 'enraged', 'hostile', 'bitter', 'resentment',
      'wrath', 'temper', 'tantrum', 'غاضب', 'غضب', 'غيظ', 'كره', 'بغض',
      'عنف', 'مجنون', 'حقد', 'ثأر', 'انتقام', 'أكره', 'غيظ'
    ]
  },
  calm: {
    label: 'Calm · هادئ',
    colors: ['#2E9E8F', '#A8D8D0', '#1A6B61'],
    animation: 'wave',
    shape: 'waves',
    keywords: [
      'calm', 'peace', 'peaceful', 'serene', 'serenity', 'quiet', 'tranquil',
      'tranquility', 'relax', 'relaxed', 'relaxation', 'rest', 'gentle',
      'still', 'stillness', 'zen', 'meditate', 'meditation', 'breathe',
      'breath', 'mindful', 'mindfulness', 'هادئ', 'هدوء', 'سكينة', 'راحة',
      'سلام', 'أمان', 'استقرار', 'تأمل', 'طمأنينة', 'اطمئنان'
    ]
  },
  romantic: {
    label: 'Romantic · رومانسي',
    colors: ['#E91E8C', '#FF6B9D', '#C0006A'],
    animation: 'glow',
    shape: 'circles',
    keywords: [
      'love', 'romantic', 'romance', 'passion', 'passionate', 'kiss', 'heart',
      'adore', 'adoration', 'desire', 'longing', 'intimate', 'intimacy',
      'tender', 'tenderness', 'affection', 'devotion', 'cherish', 'darling',
      'sweetheart', 'beloved', 'حب', 'عشق', 'رومانسي', 'غرام', 'هيام',
      'قلب', 'محبة', 'عاشق', 'وداد', 'شوق', 'وله', 'هوى', 'حبيب'
    ]
  },
  scary: {
    label: 'Scary · مرعب',
    colors: ['#4B0082', '#0D0D0D', '#6A0DAD'],
    animation: 'glow',
    shape: 'triangles',
    keywords: [
      'scary', 'fear', 'afraid', 'terrified', 'terror', 'horror', 'horrified',
      'nightmare', 'dark', 'darkness', 'monster', 'ghost', 'death', 'dead',
      'evil', 'demon', 'devil', 'sinister', 'creepy', 'eerie', 'dread',
      'dreadful', 'panic', 'phobia', 'خوف', 'خائف', 'مرعب', 'رعب', 'فزع',
      'ظلام', 'ظلمة', 'موت', 'شيطان', 'وحش', 'كابوس', 'جن', 'عفريت'
    ]
  },
  energetic: {
    label: 'Energetic · نشيط',
    colors: ['#39FF14', '#00FFFF', '#7FFF00'],
    animation: 'pulse',
    shape: 'circles',
    keywords: [
      'energy', 'energetic', 'power', 'powerful', 'strong', 'strength',
      'active', 'action', 'fast', 'speed', 'run', 'rush', 'excited',
      'excitement', 'thrill', 'thrilling', 'electric', 'fire', 'fierce',
      'intense', 'intensity', 'drive', 'motivated', 'motivation', 'نشاط',
      'نشيط', 'قوة', 'طاقة', 'سرعة', 'حماس', 'حماسة', 'نار', 'شغف',
      'حيوية', 'إثارة', 'تحفيز'
    ]
  },
  mysterious: {
    label: 'Mysterious · غامض',
    colors: ['#3F3F8F', '#C0C0C0', '#1A1A4E'],
    animation: 'drift',
    shape: 'waves',
    keywords: [
      'mystery', 'mysterious', 'secret', 'secrets', 'unknown', 'strange',
      'weird', 'odd', 'puzzle', 'enigma', 'hidden', 'shadow', 'shadows',
      'whisper', 'silence', 'curious', 'curiosity', 'wonder', 'magical',
      'magic', 'mystic', 'mystical', 'occult', 'غموض', 'غامض', 'سر', 'أسرار',
      'مجهول', 'خفي', 'لغز', 'عجيب', 'غريب', 'صمت', 'همس', 'سحر', 'خفايا'
    ]
  }
};

const MOOD_KEYS = Object.keys(MOODS);
const RANDOM_WORDS = [
  'حب', 'rage', 'serenity', 'dream', 'storm', 'whisper', 'fire',
  'mystery', 'joy', 'shadow', 'عشق', 'darkness', 'energy', 'soul',
  'sorrow', 'passion', 'calm', 'terror', 'hope', 'alone'
];



const wordInput    = document.getElementById('word-input');
const btnGenerate  = document.getElementById('btn-generate');
const btnRandom    = document.getElementById('btn-random');
const btnCopy      = document.getElementById('btn-copy');
const btnDownload  = document.getElementById('btn-download');
const moodBadge    = document.getElementById('mood-badge');
const canvas       = document.getElementById('main-canvas');
const canvasHint   = document.getElementById('canvas-hint');
const copyToast    = document.getElementById('copy-toast');
const ctx          = canvas.getContext('2d');

const swatchColors = [
  document.getElementById('swatch-color-0'),
  document.getElementById('swatch-color-1'),
  document.getElementById('swatch-color-2')
];
const swatchHexes = [
  document.getElementById('swatch-hex-0'),
  document.getElementById('swatch-hex-1'),
  document.getElementById('swatch-hex-2')
];



let currentMoodKey  = null;
let currentColors   = ['#222', '#333', '#444'];
let targetColors    = ['#222', '#333', '#444'];
let lerpColors      = ['#222', '#333', '#444'];
let animationActive = false;
let rafId           = null;
let startTime       = null;
let particles       = [];
let toastTimer      = null;



function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => {
    const x = Math.max(0, Math.min(255, Math.round(v)));
    return x.toString(16).padStart(2, '0');
  }).join('');
}

function lerpColor(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r + (b.r - a.r) * t,
    a.g + (b.g - a.g) * t,
    a.b + (b.b - a.b) * t
  );
}



function detectMood(text) {
  const lower = text.toLowerCase().trim();
  if (!lower) return null;

  const scores = {};
  MOOD_KEYS.forEach(key => { scores[key] = 0; });

  MOOD_KEYS.forEach(key => {
    MOODS[key].keywords.forEach(kw => {
      if (lower.includes(kw)) {
        scores[key]++;
      }
    });
  });

  const best = MOOD_KEYS.reduce((a, b) => scores[a] >= scores[b] ? a : b);
  if (scores[best] === 0) {
    // Fallback: pick based on text length / char code sum for determinism
    const sum = [...lower].reduce((acc, c) => acc + c.charCodeAt(0), 0);
    return MOOD_KEYS[sum % MOOD_KEYS.length];
  }
  return best;
}



function initParticles(shape, w, h) {
  const count = shape === 'waves' ? 6 : 28;
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(makeParticle(shape, w, h, i, count));
  }
}

function makeParticle(shape, w, h, i, total) {
  const angle = (i / total) * Math.PI * 2;
  return {
    x:     Math.random() * w,
    y:     Math.random() * h,
    vx:    (Math.random() - 0.5) * 0.6,
    vy:    (Math.random() - 0.5) * 0.6,
    size:  shape === 'triangles'
             ? 8 + Math.random() * 28
             : shape === 'waves'
               ? (i + 1) * (h / 7)
               : 10 + Math.random() * 50,
    alpha: 0.12 + Math.random() * 0.35,
    colorIdx: i % 3,
    phase: Math.random() * Math.PI * 2,
    shape,
    waveAmp:   20 + Math.random() * 40,
    waveFreq:  0.003 + Math.random() * 0.005,
    waveSpeed: 0.4 + Math.random() * 0.6
  };
}



function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr  = window.devicePixelRatio || 1;
  canvas.width  = rect.width  * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  if (animationActive && currentMoodKey) {
    initParticles(MOODS[currentMoodKey].shape, rect.width, rect.height);
  }
}

function drawCircle(x, y, r, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawTriangle(x, y, size, color, alpha, angle) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(size * 0.866, size * 0.5);
  ctx.lineTo(-size * 0.866, size * 0.5);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawWaveLine(p, w, color, alpha, t) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const yBase = p.size;
  ctx.moveTo(0, yBase);
  for (let x = 0; x <= w; x += 4) {
    const y = yBase + Math.sin((x * p.waveFreq + t * p.waveSpeed + p.phase)) * p.waveAmp;
    ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function getAnimatedAlpha(anim, baseAlpha, t, phase) {
  switch (anim) {
    case 'pulse': return baseAlpha * (0.6 + 0.4 * Math.sin(t * 2.2 + phase));
    case 'glow':  return baseAlpha * (0.5 + 0.5 * Math.abs(Math.sin(t * 1.4 + phase)));
    case 'drift': return baseAlpha * (0.7 + 0.3 * Math.cos(t * 0.9 + phase));
    case 'wave':  return baseAlpha * (0.55 + 0.45 * Math.sin(t * 1.8 + phase));
    default:      return baseAlpha;
  }
}

function draw(timestamp) {
  if (!startTime) startTime = timestamp;
  const elapsed = (timestamp - startTime) / 1000;

  const dpr = window.devicePixelRatio || 1;
  const W   = canvas.width  / dpr;
  const H   = canvas.height / dpr;

  // Smoothly lerp colours toward target (transition speed)
  const lerpSpeed = 0.035;
  lerpColors = lerpColors.map((c, i) => lerpColor(c, targetColors[i], lerpSpeed));

  const mood = MOODS[currentMoodKey];
  const anim = mood.animation;
  const shape = mood.shape;

  // Background gradient
  const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.75);
  grad.addColorStop(0, lerpColors[0] + '40');
  grad.addColorStop(0.5, lerpColors[2] + '20');
  grad.addColorStop(1, '#000000');
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Draw particles
  particles.forEach((p, idx) => {
    const color = lerpColors[p.colorIdx];
    const a = getAnimatedAlpha(anim, p.alpha, elapsed, p.phase);

    if (shape === 'waves') {
      drawWaveLine(p, W, color, a, elapsed);
    } else if (shape === 'circles') {
      const r = p.size;
      // Pulse / glow size modulation
      const sizeBonus = (anim === 'pulse' || anim === 'glow')
        ? r * 0.25 * Math.sin(elapsed * 2 + p.phase)
        : 0;
      drawCircle(p.x, p.y, r + sizeBonus, color, a);
    } else if (shape === 'triangles') {
      const angle = elapsed * (0.3 + idx * 0.07) + p.phase;
      drawTriangle(p.x, p.y, p.size, color, a, angle);
    }

    // Move particles (not waves)
    if (shape !== 'waves') {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -p.size)  p.x = W + p.size;
      if (p.x > W + p.size) p.x = -p.size;
      if (p.y < -p.size)  p.y = H + p.size;
      if (p.y > H + p.size) p.y = -p.size;
    }
  });

  // Centre glow for romantic/glow modes
  if (anim === 'glow') {
    const glowA = 0.08 + 0.07 * Math.sin(elapsed * 1.5);
    const gGrad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.min(W, H) * 0.4);
    gGrad.addColorStop(0, lerpColors[0] + 'FF');
    gGrad.addColorStop(1, 'transparent');
    ctx.globalAlpha = glowA;
    ctx.fillStyle = gGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;
  }

  rafId = requestAnimationFrame(draw);
}



function activateMood(moodKey) {
  const mood = MOODS[moodKey];
  currentMoodKey = moodKey;
  targetColors   = [...mood.colors];

  // Init particles if first run or shape changed
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.width  / dpr;
  const H = canvas.height / dpr;
  initParticles(mood.shape, W, H);

  // Update mood badge
  moodBadge.textContent = mood.label;
  moodBadge.classList.add('active');

  // Update swatches
  mood.colors.forEach((hex, i) => {
    swatchColors[i].style.background = hex;
    swatchColors[i].style.boxShadow  = `0 4px 20px ${hex}55`;
    swatchHexes[i].textContent = hex.toUpperCase();
    swatchHexes[i].style.color = hex;
  });

  // Hide idle hint
  canvasHint.classList.add('hidden');

  // Enable action buttons
  btnCopy.disabled     = false;
  btnDownload.disabled = false;

  // Start or continue animation
  if (!animationActive) {
    animationActive = true;
    startTime = null;
    rafId = requestAnimationFrame(draw);
  }
}



function handleGenerate() {
  const text = wordInput.value.trim();
  if (!text) {
    wordInput.focus();
    wordInput.classList.add('shake');
    setTimeout(() => wordInput.classList.remove('shake'), 400);
    return;
  }
  const moodKey = detectMood(text);
  activateMood(moodKey);
}

function handleRandom() {
  const word = RANDOM_WORDS[Math.floor(Math.random() * RANDOM_WORDS.length)];
  wordInput.value = word;
  const moodKey = detectMood(word);
  activateMood(moodKey);
}

function handleCopy() {
  const hexList = MOODS[currentMoodKey].colors.map(c => c.toUpperCase()).join('  ');
  navigator.clipboard.writeText(hexList).then(() => {
    copyToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => copyToast.classList.remove('show'), 2400);
  }).catch(() => {
    // Fallback for browsers without clipboard API
    const ta = document.createElement('textarea');
    ta.value = hexList;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    copyToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => copyToast.classList.remove('show'), 2400);
  });
}

function handleDownload() {
  // Draw a clean export version at fixed resolution
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width  = 1280;
  exportCanvas.height = 720;
  const ectx = exportCanvas.getContext('2d');

  const W = exportCanvas.width;
  const H = exportCanvas.height;
  const mood = MOODS[currentMoodKey];
  const cols = lerpColors;

  // Background
  const grad = ectx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W,H)*0.75);
  grad.addColorStop(0, cols[0] + '55');
  grad.addColorStop(0.5, cols[2] + '30');
  grad.addColorStop(1, '#000000');
  ectx.fillStyle = grad;
  ectx.fillRect(0, 0, W, H);

  // Draw some static decorative elements
  const tS = Date.now() / 1000;
  for (let i = 0; i < 22; i++) {
    const x = (Math.sin(i * 2.39996) * 0.5 + 0.5) * W;
    const y = (Math.cos(i * 1.61803) * 0.5 + 0.5) * H;
    const r = 15 + i * 6;
    const a = 0.08 + (i % 3) * 0.08;
    const col = cols[i % 3];
    if (mood.shape === 'circles') {
      ectx.save();
      ectx.globalAlpha = a;
      ectx.beginPath();
      ectx.arc(x, y, r, 0, Math.PI * 2);
      ectx.fillStyle = col;
      ectx.fill();
      ectx.restore();
    } else if (mood.shape === 'triangles') {
      ectx.save();
      ectx.globalAlpha = a;
      ectx.translate(x, y);
      ectx.rotate(i * 0.5);
      ectx.beginPath();
      ectx.moveTo(0, -r);
      ectx.lineTo(r * 0.866, r * 0.5);
      ectx.lineTo(-r * 0.866, r * 0.5);
      ectx.closePath();
      ectx.fillStyle = col;
      ectx.fill();
      ectx.restore();
    }
  }

  // Wave lines for wave shape
  if (mood.shape === 'waves') {
    for (let wi = 0; wi < 6; wi++) {
      const yBase = (wi + 1) * (H / 7);
      ectx.save();
      ectx.globalAlpha = 0.2 + wi * 0.04;
      ectx.strokeStyle = cols[wi % 3];
      ectx.lineWidth = 3;
      ectx.beginPath();
      ectx.moveTo(0, yBase);
      for (let x = 0; x <= W; x += 6) {
        const y = yBase + Math.sin(x * 0.004 + wi * 1.2) * (30 + wi * 10);
        ectx.lineTo(x, y);
      }
      ectx.stroke();
      ectx.restore();
    }
  }

  // Overlay text
  ectx.save();
  ectx.globalAlpha = 0.85;
  ectx.fillStyle = '#ffffff';
  ectx.font = 'bold 32px serif';
  ectx.textAlign = 'center';
  ectx.fillText('لون الكلمة', W / 2, H - 60);
  ectx.font = '18px sans-serif';
  ectx.globalAlpha = 0.5;
  ectx.fillText(mood.label, W / 2, H - 28);
  ectx.restore();

  // Download
  const link = document.createElement('a');
  const word = wordInput.value.trim() || 'lawn-al-kalima';
  link.download = `lawn-al-kalima-${word.substring(0, 20).replace(/\s+/g, '-')}.png`;
  link.href = exportCanvas.toDataURL('image/png');
  link.click();
}


wordInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleGenerate();
});

btnGenerate.addEventListener('click', handleGenerate);
btnRandom.addEventListener('click', handleRandom);
btnCopy.addEventListener('click', handleCopy);
btnDownload.addEventListener('click', handleDownload);



let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    resizeCanvas();
  }, 120);
});



(function injectShakeKeyframe() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-6px); }
      40%      { transform: translateX(6px); }
      60%      { transform: translateX(-4px); }
      80%      { transform: translateX(4px); }
    }
    .shake { animation: shake 0.38s ease; }
  `;
  document.head.appendChild(style);
})();



(function init() {
  resizeCanvas();
  wordInput.focus();
})();
