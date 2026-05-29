# सङ्क्षेपरामायणम् — Mobile Edition

A **mobile-first Progressive Web App (PWA)** for studying the Saṅkṣēpa Rāmāyaṇam on phones and tablets.

## 🌐 Live Demo

**[Open on Mobile →](https://1amongus.github.io/samkshepa-ramayanam-mobile/)**

> Add to Home Screen for an app-like experience with offline support!

## 📱 Mobile Features

- **Touch-optimized** — Large tap targets (44px minimum), swipe gestures
- **Single-column layout** — Śloka and Analysis as separate tabs (no cramped split-view)
- **Swipe navigation** — Swipe left/right to switch between Śloka and Analysis
- **Settings drawer** — Toggle analysis rows via touch-friendly switches
- **PWA with offline support** — Service worker caches pages for offline reading
- **Safe-area aware** — Respects iPhone notch and bottom bars
- **Responsive** — Auto-adapts to phone, tablet, and desktop
- **Horizontal scroll** — Analysis tables scroll smoothly with sticky row numbers

## 🚀 Getting Started

### On Mobile

1. Visit https://1amongus.github.io/samkshepa-ramayanam-mobile/
2. Tap **"Add to Home Screen"** in your browser menu
3. Launch from home screen — runs fullscreen like a native app

### On Desktop

Opens in split-view mode automatically on screens wider than 1024px.

### Offline

After first visit, the app caches core pages. Works without internet connection.

## 🏗️ Architecture

```
├── index.html          # Mobile-first SPA shell
├── manifest.json       # PWA manifest (installable)
├── sw.js               # Service worker (offline cache)
├── sloka-modern.css    # Mobile śloka styling
├── anusaaraka/         # Analysis pages (touch-optimized CSS)
│   ├── style.css       # Mobile-responsive table styles
│   └── popup-helper.js # Tap-based karaka tooltips
├── sr/                 # Kāraka analysis images
├── dot/                # Samāsa compound diagrams
└── pix/                # App icons and images
```

## 🔄 Related Projects

| Version | Description | Link |
|---------|-------------|------|
| **Modern** | Desktop-optimized with split-view | [samkshepa-ramayanam-study](https://github.com/1amongus/samkshepa-ramayanam-study) |
| **Legacy** | Original theme, fixed for modern browsers | [legacy-samkshepa-ramayanam](https://github.com/1amongus/legacy-samkshepa-ramayanam) |
| **Mobile** | This repo — phone/tablet optimized PWA | You are here |

## 🙏 Credits

- **Content:** Rashtriya Sanskrit Sansthan, New Delhi
- **Interface:** Department of Sanskrit Studies, University of Hyderabad
- **Guidance:** Prof. Amba Kulkarni

## 📄 License

GNU General Public License v2 — see [COPYING.txt](COPYING.txt).
