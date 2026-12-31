# Binary Pool — Number Guessing Game

An interactive Akinator-style binary search guessing game hosted by Deadpool, his variants (Lady Deadpool, Dogpool, Cowboy Deadpool), and a reluctant Wolverine.

Pick any integer range `[l, r]`, answer with clickable buttons (or keyboard shortcuts), and watch the search space shrink live with the exact worst-case step count left (`ceil(log2(r - l + 1))`).

Includes both:
- **Interactive Web Game** (`index.html`) — zero build step, works offline or directly on GitHub Pages.
- **C++ CLI Version** (`number_guessing.cpp`) — the original terminal version with overflow-safe 64-bit `long long` math.

## Play the Web Game

Open `index.html` in any browser (or enable **GitHub Pages** on this repo to share a live link).

### Features
- **5 switchable hosts**: Classic Deadpool, Lady Deadpool, Dogpool, Cowboy Deadpool, and Wolverine — each with custom vector comic-book art, theme colors, status tags, quips, and occasional off-screen banter cameos.
- **Click or keyboard controls**: `<` Lower (`←`), `=` Exact (`Enter`), `>` Higher (`→`), `>=` At Least (`↑`), plus Undo (`Z`).
- **Live math & visualizer**: Shrinking range bar, exact midpoint marker, remaining possibility count, and live `at most X steps` countdown powered by `BigInt` (no overflow even on huge ranges).
- **Bluff detection & trace log**: Catches contradictory answers immediately if bounds cross, plus a toggleable step-by-step binary search trace log.
- **Number easter eggs & optional SFX**: Special reactions for classic numbers and lightweight Web Audio sound effects (toggleable).

## Build and Run the C++ CLI Version

```bash
g++ -std=c++17 -O2 -Wall -Wextra number_guessing.cpp -o guess
./guess
```

On Windows (PowerShell/CMD):

```powershell
g++ -std=c++17 -O2 -Wall -Wextra number_guessing.cpp -o guess.exe
.\guess.exe
```

## How It Works

Both versions use the same upper-mid binary search split:

```text
mid = left + (right - left + 1) / 2
```

Every click removes roughly half the remaining numbers, guaranteeing the answer in at most `ceil(log2(r - l + 1))` steps.
