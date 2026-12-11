# CSS Lab — Flexbox, Grid & Animation Challenge

A responsive red-and-white themed mini-showcase built for **WeIntern Web Development Internship — Task 3**. It uses a bold editorial palette with crimson accents, warm white surfaces, and charcoal contrast while demonstrating practical CSS layout and motion techniques in three focused sections.

## Live Demo
Add your GitHub Pages URL here after deployment.

## Exercises covered

### 1. Flexbox layout
- Three feature cards in one horizontal row on desktop.
- Cards stack vertically below the mobile breakpoint.
- Uses `display: flex`, `justify-content`, `align-items`, `gap`, and `flex: 1`.
- Includes subtle hover lift and shadow feedback.

### 2. CSS Grid layout
- Six dashboard/gallery tiles.
- Uses `grid-template-columns: repeat()` and responsive grid sizing.
- Demonstrates column and row spanning on the feature tile.
- Rearranges into a two-column layout on mobile.

### 3. Animation
- Hover transitions using `transition` and `transform`.
- Button interaction feedback.
- CSS keyframe pulse indicator.
- Scroll reveal using `IntersectionObserver`.
- Respects `prefers-reduced-motion`.

## Tech stack
- HTML5
- CSS3 (Flexbox, Grid, transitions, transforms, keyframes, media queries)
- Vanilla JavaScript

## Folder structure
```text
weintern-task3-css-challenge/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   └── README.txt
├── README.md
└── .gitignore
```

## Run locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Open `index.html` using Live Server or a browser.
4. Resize the browser to test desktop and mobile layouts.

## Screenshots for submission
Save these screenshots in the `screenshots/` folder:
- `flexbox-desktop.png` — three cards in a horizontal row.
- `flexbox-mobile.png` — cards stacked vertically.
- `grid-layout.png` — all six grid tiles.
- `animation-demo.png` — card or button hover state.

## GitHub Pages deployment
1. Create a separate repository, for example `weintern_task3_css_challenge`.
2. Upload the **contents** of this folder (not the ZIP) to the repository root.
3. Confirm `index.html` is at the repository root.
4. Go to **Settings → Pages**.
5. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
6. Add the published URL to the Live Demo section above.

---
Created as a practical CSS challenge submission.
