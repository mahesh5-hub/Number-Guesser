# Number Guessing Game (v1 — C++ CLI)

A small C++ CLI game that guesses the integer you're thinking of using binary search.

You pick any range `[l, r]`. On each turn, the guesser shows the narrowed interval, how many numbers remain, and the exact worst-case number of steps left (`ceil(log2(r - l + 1))`).

## Build and Run

```bash
g++ -std=c++17 -O2 -Wall -Wextra number_guessing.cpp -o guess
./guess
```

On Windows (PowerShell/CMD):

```powershell
g++ -std=c++17 -O2 -Wall -Wextra number_guessing.cpp -o guess.exe
.\guess.exe
```

## Controls

| Input | Meaning |
| --- | --- |
| `<` | Your number is smaller than the guess |
| `>` | Your number is bigger than the guess |
| `>=` | Your number is greater than or equal to the guess |
| `=` | Exact match |
| `q` | Quit |

## Example

```text
Think of an integer. Keep it to yourself.
I'll narrow it down using binary search (type q anytime to exit).

Your number lies between? (enter l r): 1 100

Locked in [1, 100] (100 possible).
I'll find it in at most 7 steps.
Tell me: '<' smaller | '>' bigger | '>=' at least | '=' exact | 'q' quit

[1..100 | 100 left | at most 7 steps left]
Step 1 - is your number 51? <

[1..50 | 50 left | at most 6 steps left]
Step 2 - is your number 26? >=

[26..50 | 25 left | at most 5 steps left]
Step 3 - is your number 38? <

[26..37 | 12 left | at most 4 steps left]
Step 4 - is your number 32? >=

[32..37 | 6 left | at most 3 steps left]
Step 5 - is your number 35? >=

[35..37 | 3 left | at most 2 steps left]
Step 6 - is your number 36? >=

[36..37 | 2 left | at most 1 step left]
Step 7 - is your number 37? >=

Got it. Your number is 37.
Found in 7 steps (worst case was 7).
```

## How It Works

The search uses the upper-mid binary search split (`mid = left + (right - left + 1) / 2`, written overflow-safe for the full 64-bit `long long` range). Every step cuts the remaining interval roughly in half, catching contradictory answers immediately if the bounds cross.
