# ⚡ JATIN — Cyber-Neobrutalist SDE Portfolio v2.0

> High-performance, futuristic portfolio with an interactive Algorithmic Whiteboard, ATS-Optimized Resume Engine, Cyber Terminal OS, and DSA deep-dive reader.

---

## 🏛️ Architecture & Codebase Design

The portfolio is structured with clean separation of concerns, zero bloated external frameworks, and high maintainability:

```
portfolio/
├── index.html               # Semantic HTML5 with ARIA accessibility & modal architectures
├── style.css                # Master stylesheet orchestrator
├── main.js                  # Entrypoint & backward compatibility wrapper
├── README.md                # Technical documentation & usage guide
│
├── css/                     # Scoped, modular design system
│   ├── variables.css        # Cyber-Neobrutalist color tokens, shadows & geometry
│   ├── base.css             # Resets, cyber scanline overlay & matrix background grid
│   ├── components.css       # Tactile buttons, 3D tilt cards, HUD docks & modals
│   ├── terminal.css         # Retro CRT terminal header, prompt styling & command chips
│   ├── drawing.css          # Whiteboard canvas layout, palettes & toolbars
│   ├── resume.css           # Interactive resume & print stylesheet (@media print)
│   └── notes.css            # DSA reader with code highlight syntax & complexity tags
│
└── js/                      # Modular JavaScript engines
    ├── audio.js             # Web Audio API futuristic sound synthesizer (0kb assets)
    ├── terminal.js          # Interactive CLI with history (Arrow Up/Down) & autocomplete
    ├── drawing.js           # Smooth quadratic-bezier 2D Canvas with touch & stylus support
    ├── resume.js            # Resume modal controller & PDF export trigger
    ├── notes.js             # High-yield DSA algorithm notes database & C++ code viewer
    ├── projects.js          # Interactive project category filtering & architecture modal
    └── app.js               # Main orchestrator, 3D card tilt, toasts & shortcuts
```

---

## 🚀 Key Features

### 1. 🎨 Algorithmic Whiteboard & Scratchpad (`js/drawing.js`)
- **Ultra-Smooth Drawing**: Uses quadratic bezier curve smoothing (`quadraticCurveTo`) for zero-lag strokes on both mouse and touch devices.
- **Tools**: Fine Pen, Cyber Neon Glow Marker, Straight Line, DSA Graph Node Stamp, and Eraser.
- **DSA Binary Search Tree Template**: One-click BST generator to quickly sketch tree and graph diagrams.
- **Grids**: Switch between Dark Matrix Grid, Dot Matrix, Graph Paper, and Pitch Dark.
- **Undo & Export**: Full undo stack and instant PNG download.

### 2. 📄 ATS-Optimized Resume Engine (`js/resume.js`, `css/resume.css`)
- **Interactive Modal**: Tabbed navigation between Education, Technical Arsenal, Key Projects, and Engineering Ethos.
- **One-Click Print / PDF Export**: Scoped `@media print` CSS formats the resume into a clean, professional, single-page document.
- **Clipboard Summary**: Instant recruiter-friendly summary copy.

### 3. 💻 Cyber HUD Terminal 2.0 (`js/terminal.js`)
- **Commands**: `about`, `philosophy`, `skills`, `projects`, `resume`, `draw`, `notes`, `stats`, `contact`, `matrix`, `clear`, `whoami`.
- **Keyboard Navigation**: History browsing with <kbd>↑</kbd> and <kbd>↓</kbd>, and autocomplete with <kbd>Tab</kbd>.
- **Global Shortcut**: Press <kbd>Ctrl + K</kbd> or <kbd>/</kbd> anywhere to focus the terminal.

### 4. 📚 DSA Deep Dive Reader (`js/notes.js`)
- Real C++20 code implementations for:
  - **Arrays, Two Pointers & Sliding Window** (Dutch National Flag & Dynamic Window Contraction)
  - **Trees, Graphs & Traversals** (Cycle detection in undirected graphs with BFS queues)
  - **Dynamic Programming Master Patterns** (Space-optimized 0/1 Knapsack Pattern)
- Complexity badges ($O(N)$, $O(1)$) and one-click snippet copy with toast notifications.

### 5. 🔊 Web Audio API Synthesizer (`js/audio.js`)
- Generates futuristic sci-fi sound effects natively in the browser without loading heavy `.mp3` or `.wav` files.
- Includes a toggle button in the header with persistent state saved in `localStorage`.

---

## 🛠️ How to Run & Deploy

### Run Locally:
Double-click `index.html` to open it directly in any modern browser, or run a local server:
```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

### Deploy to GitHub Pages:
1. Push this folder to a GitHub repository.
2. Go to **Settings** > **Pages**.
3. Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
4. Click **Save**. Your site will be live instantly!
