# Flappy Bird Clone

A simple, playable Flappy Bird clone built with HTML, CSS, and JavaScript.

## Quick Start

1. Download or clone this folder.
2. Open `index.html` in a modern browser (Chrome/Edge/Firefox/Safari).
   - Optional: run a local server for best results.

### Start a local server (optional)

```bash
# Using Python 3
python -m http.server 5500
# Then open http://localhost:5500
```

On Windows (PowerShell), you can also simply double-click `index.html` to play.

## How to Play

- Click, tap, or press SPACE to make the bird flap.
- Avoid hitting the pipes or the ground.
- Your score increases when you pass pipes.
- High score is saved in your browser (localStorage).

## Files

- `index.html` — Main HTML document and UI elements.
- `style.css` — Styling for layout, buttons, and canvas container.
- `script.js` — Game logic: physics, rendering, pipes, collisions, scoring.

## Customization

You can tweak these values in `script.js` for difficulty:
- `pipeGap` — Opening between pipes (default: 150)
- `pipeSpeed` — Horizontal pipe speed (default: 2)
- `pipeSpawnRate` — Frames between spawns (default: 150)
- `bird.gravity` and `bird.jumpPower` — Bird feel

## Troubleshooting

- If nothing happens when pressing SPACE, click the game area once to focus it.
- If you see file access warnings, run via a local server (see above).
- Clear high score: open DevTools Console and run:

```js
localStorage.removeItem('flappyBirdHighScore')
```

## License

MIT — do whatever you like, attribution appreciated.
