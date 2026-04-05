# لون الكلمة — Lawn al-Kalima

> **"Give your words their colour"**

A minimalist, mood-driven web app that transforms any word or phrase into an animated canvas and colour palette. Type a word, click **Generate**, and watch the canvas come alive with shapes and hues that reflect the emotional tone of what you wrote.

---

## ✨ Features

- **Mood Engine** — Detects one of 8 emotional moods from the input text (supports English and Arabic keywords)
- **Live Canvas Animation** — Continuous 60fps rendering via `requestAnimationFrame`; smooth colour transitions between moods
- **3-Colour Palette** — Unique hex palette per mood displayed as swatches
- **Copy Hex Codes** — One-click clipboard copy of all three hex values
- **Download PNG** — Exports a 1280×720 still of the current composition
- **Random Word** — Instantly picks a random evocative word to inspire you
- **Fully Responsive** — Works on mobile and desktop
- **Glassmorphism UI** — Dark background with frosted-glass panels, grain overlay, Arabic/Latin typography

---

## 🎨 The 8 Moods

| Mood       | Colours               | Animation | Shape     |
|------------|-----------------------|-----------|-----------|
| Happy      | Gold / Orange / Pale  | Pulse     | Circles   |
| Sad        | Steel blue / Slate    | Drift     | Circles   |
| Angry      | Crimson / Dark red    | Pulse     | Triangles |
| Calm       | Teal / Aqua           | Wave      | Waves     |
| Romantic   | Hot pink / Rose       | Glow      | Circles   |
| Scary      | Indigo / Black        | Glow      | Triangles |
| Energetic  | Neon green / Cyan     | Pulse     | Circles   |
| Mysterious | Indigo / Silver       | Drift     | Waves     |

---

## 🗂 File Structure

```
lawn-al-kalima/
├── index.html          # Main HTML — markup & layout
├── css/
│   └── style.css       # All styles — glassmorphism, layout, animations
├── js/
│   └── script.js       # Single JS file — mood engine, canvas, events
├── README.md
└── .gitignore
```

---

## 🚀 Usage

No build step, no dependencies, no npm.

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/lawn-al-kalima.git
cd lawn-al-kalima

# Open directly in browser
open index.html
# or serve locally with any static server:
npx serve .
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

---

## 🖥 Browser Support

Works in any modern browser (Chrome, Firefox, Safari, Edge) that supports:
- `canvas` 2D API
- `requestAnimationFrame`
- `CSS backdrop-filter` (glassmorphism — gracefully degrades without it)
- `navigator.clipboard` (copy — falls back to `execCommand`)

---

## 📝 Customisation

To add or edit moods, open `js/script.js` and find the `MOODS` object at the top.  
Each entry takes:

```js
moodKey: {
  label:     'Display Name · عربي',
  colors:    ['#hex1', '#hex2', '#hex3'],
  animation: 'pulse' | 'wave' | 'drift' | 'glow',
  shape:     'circles' | 'triangles' | 'waves',
  keywords:  ['word1', 'word2', ...]
}
```

---

## 📄 License

MIT — free to use, modify, and distribute.
