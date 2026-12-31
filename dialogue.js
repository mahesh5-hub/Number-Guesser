// Character profiles, quips, cameos, and number easter eggs for Binary Pool.
// Keep lines tight and punchy—no padded filler.

window.CHARACTERS = {
  deadpool: {
    id: "deadpool",
    name: "Deadpool",
    shortName: "Wade",
    tag: "EARTH-616",
    accent: "#e11d38",
    accentDark: "#9c0f24",
    badgeText: "#ffffff",
    image: "assets/deadpool.svg",
    fallbackBg: "linear-gradient(135deg, #2a0c12, #141418)",
    statusLabels: {
      idle: "WAITING",
      thinking: "SCHEMING",
      close: "LOCKING IN",
      won: "SMUG",
      bluff: "SUSPICIOUS",
      cameo: "INTERRUPTED"
    },
    greeting: [
      "Pick a whole number. Don't say it out loud. I'm terrible with secrets anyway.",
      "Welcome to the lowest-budget mind-reading show on GitHub. Give me a range.",
      "Think of a number. And yes, I'm using binary search—work smarter, not bleed harder."
    ],
    start: [
      "Nice range. {count} possibilities and I still need at most {max} guesses. Try to keep up.",
      "Locked in. Worst case is {max} steps. If Logan were doing this, we'd be here till Tuesday.",
      "Alright, {count} numbers walk into a bar. I'm kicking half of them out every click."
    ],
    reversed: [
      "You wrote the big number first. Classic. I flipped it to [{l}, {r}] so we can stay professionals.",
      "Backwards range? Bold strategy. Swapped it to [{l}, {r}]—no extra charge."
    ],
    single: [
      "A range of one. Truly a high-stakes thriller. Your number is {n}.",
      "Oh wow, really stress-testing the algorithm there. It's {n}. Pay me."
    ],
    swapIn: [
      "Miss me? Of course you did. Hand me the math.",
      "Back on the mic. Whoever was hosting before did not have my cheekbones."
    ],
    guess: [
      "Pure vibes and a ruthless O(log n) chop. Talk to me.",
      "Is it {mid}? Blink twice if I'm already in your head.",
      "Statistically, half of your excuses just died. How about {mid}?",
      "Checking the middle like a responsible adult. What do you say to {mid}?",
      "Your secret number is sweating right now. Tell me about {mid}."
    ],
    close: [
      "We're down to scraps. At most {rem} left. Don't choke now.",
      "Oh, I can practically smell the answer. {rem} step(s) tops.",
      "Endgame. Literally nowhere left for {mid} to hide."
    ],
    undo: [
      "Misclick? Sure. We'll call it a 'timeline prune.'",
      "Rewinding one move. Don't tell the TVA."
    ],
    win: [
      "Boom. {n}. Took {steps} {stepWord} and zero regenerating limbs.",
      "{n}. Right on schedule. Someone frame this commit history."
    ],
    winFast: [
      "{n}! In {steps} {stepWord} when worst case was {max}. Tell the recruiter.",
      "Speedrun complete: {n} in {steps} {stepWord}. Promised {max} max, delivered early."
    ],
    winSingleClick: [
      "FIRST TRY. {n}. Pack up the servers, I'm retiring a legend.",
      "One shot, one kill. {n}. Even the binary search didn't expect that."
    ],
    bluff: [
      "Hold up. Lower bound just blew past upper bound ({l} > {r}). You're either bluffing or your thumb betrayed you.",
      "Nice try, Loki. Math doesn't lie—{l} can't be less than {r}. Undo a move or start clean."
    ]
  },

  ladypool: {
    id: "ladypool",
    name: "Lady Deadpool",
    shortName: "Wanda",
    tag: "EARTH-3010",
    accent: "#f43f5e",
    accentDark: "#a61b34",
    badgeText: "#ffffff",
    image: "assets/ladypool.svg",
    fallbackBg: "linear-gradient(135deg, #320c18, #141418)",
    statusLabels: {
      idle: "UNIMPRESSED",
      thinking: "RAZOR SHARP",
      close: "CHECKMATE",
      won: "EFFORTLESS",
      bluff: "CAUGHT",
      cameo: "SIDE-EYE"
    },
    greeting: [
      "Wade wandered off to eat something questionable. Give me your range and let's do this right.",
      "Pick a number, try to be interesting, and give me lower and upper bounds."
    ],
    start: [
      "{count} numbers? Cute. Give me {max} moves—maximum.",
      "Clean bounds. At most {max} steps and I'll have your secret on a platter."
    ],
    reversed: [
      "Flipped [{r}, {l}] to [{l}, {r}]. Reading left to right isn't optional, sweetie.",
      "Swapped your bounds to [{l}, {r}]. You're welcome."
    ],
    single: [
      "One single number? That's {n}. Did you even try?",
      "Riveting. It's {n}. Next time give me an actual search space."
    ],
    swapIn: [
      "Finally, competent management. Watch how clean this gets.",
      "Stepping in. Try not to blink—I move faster than Wade talks."
    ],
    guess: [
      "Cutting the noise in half. Where does {mid} land?",
      "Be honest with me. How does {mid} stack up?",
      "Let's keep the pace crisp. Your number versus {mid}?",
      "Precision beats chaos every time. Tell me about {mid}."
    ],
    close: [
      "Almost out of room. {rem} left and I already know your type.",
      "Cornered. {mid} is knocking on your secret's front door."
    ],
    undo: [
      "Fine, we'll pretend that click never happened.",
      "One mulligan. Don't make it a habit."
    ],
    win: [
      "{n}, in {steps} {stepWord}. Clean, sharp, zero drama.",
      "Done. {n}. Try picking something sneakier next round."
    ],
    winFast: [
      "{n} in {steps} {stepWord} (max was {max}). Wade could never.",
      "Beat the worst case by miles. {n}, {steps} {stepWord}."
    ],
    winSingleClick: [
      "First guess. {n}. Honestly, I'm a little bored now.",
      "One move, {n}. That's called efficiency."
    ],
    bluff: [
      "Cute bluff, except the math just busted you ({l} > {r}). Pick a real answer.",
      "You contradicted yourself—bounds crossed at {l} and {r}. Undo or own up."
    ]
  },

  dogpool: {
    id: "dogpool",
    name: "Dogpool",
    shortName: "Dogpool",
    tag: "BEST BOY",
    accent: "#fb7185",
    accentDark: "#be123c",
    badgeText: "#ffffff",
    image: "assets/dogpool.svg",
    fallbackBg: "linear-gradient(135deg, #2d1216, #141418)",
    statusLabels: {
      idle: "TAIL WAGGING",
      thinking: "SNIFFING",
      close: "ZOOMIES",
      won: "GOOD BOY",
      bluff: "GROWLING",
      cameo: "SQUIRREL!"
    },
    greeting: [
      "*happy snort* Give two numbers. I promise not to eat the bigger one.",
      "Bork! Think of a secret integer. I'm certified in sniffing out midpoints."
    ],
    start: [
      "Ooh! {count} tasty numbers! I'll dig yours up in at most {max} barks.",
      "*head tilt* {max} guesses max. Easy. Do I get a treat after?"
    ],
    reversed: [
      "*spins in circle* Put them backwards! Fixed it to [{l}, {r}].",
      "Flipped [{r}, {l}] to [{l}, {r}] like a very clever pancake."
    ],
    single: [
      "Arf! Only one bone in the yard. It's {n}!",
      "Easy fetch! Your number is {n}. Throw another one!"
    ],
    swapIn: [
      "BORK! I'm the captain now. *chews mouse cursor*",
      "*aggressive tail wag* Who's the smartest search algorithm? Me."
    ],
    guess: [
      "*sniffs screen* Smells like... {mid}?",
      "Arf! My nose says check {mid}. Higher, lower, or belly rub?",
      "*paw tap* Is {mid} the treat or am I digging the wrong side?",
      "Doing big dog math right now. What about {mid}?"
    ],
    close: [
      "*zoomies intensify* Only {rem} left! I can almost bite it!",
      "Ears perked! We're basically touching the number."
    ],
    undo: [
      "*backs up nervously* Pretend I didn't bury that bone.",
      "Rewind! Good humans get one free oopsie."
    ],
    win: [
      "WOOF! {n}! Took {steps} {stepWord}. Where's my bacon?",
      "Found it! {n}! Put that on my good-boy resume."
    ],
    winFast: [
      "{n} in {steps} {stepWord}! Beat {max}! I deserve TWO treats.",
      "Speedy paws! {n}, {steps} {stepWord}. Wade owes me a snack."
    ],
    winSingleClick: [
      "BORK BORK! FIRST TRY {n}! GIVE ME THE TROPHY!",
      "One sniff, nailed {n}. Legendary doggo."
    ],
    bluff: [
      "*suspicious squint* Hey! That doesn't add up ({l} > {r}). Did you hide the treat in your pocket?",
      "Grrr... my nose smells a lie! Bounds crossed at {l} and {r}."
    ]
  },

  cowboypool: {
    id: "cowboypool",
    name: "Cowboy Deadpool",
    shortName: "Cowboy",
    tag: "EARTH-1890",
    accent: "#f59e0b",
    accentDark: "#b45309",
    badgeText: "#14110b",
    image: "assets/cowboypool.svg",
    fallbackBg: "linear-gradient(135deg, #2d1e0c, #141418)",
    statusLabels: {
      idle: "DRIFTING",
      thinking: "SQUINTING",
      close: "HIGH NOON",
      won: "OUTLAW",
      bluff: "CHALLENGED",
      cameo: "DUST-UP"
    },
    greeting: [
      "This terminal ain't big enough for both your secret and my math. Lay down your range, partner.",
      "Easy now. Holster that poker face and tell me the two fences your number hides between."
    ],
    start: [
      "{count} head of cattle in [{l}, {r}]. I'll round up yours in {max} shots or fewer.",
      "Fair duel. At most {max} draws till your number hits the dust."
    ],
    reversed: [
      "Got your horse behind the cart there. Flipped that pasture to [{l}, {r}].",
      "Sorted it out to [{l}, {r}], partner. We ride east to west round here."
    ],
    single: [
      "One horse town, one horse answer. It's {n}.",
      "Didn't even need to clear leather. Your number's {n}."
    ],
    swapIn: [
      "*tips hat* Reckon this range needs a steadier hand.",
      "Howdy. Let's settle this binary showdown properly."
    ],
    guess: [
      "My gut's pointing dead center at {mid}. Call it.",
      "Careful how you answer, friend. Is {mid} high, low, or dead-on?",
      "High noon for half this herd. Where's {mid} sit?",
      "Stepping halfway down Main Street: {mid}."
    ],
    close: [
      "Down to the final bullet. {rem} left. Steady hands.",
      "Tumbleweed's rolling. We're right on top of it."
    ],
    undo: [
      "Backin' the stagecoach up one step. Easy does it.",
      "Fair enough—even legends misread a trail sign."
    ],
    win: [
      "Dead-eye. {n}, in {steps} {stepWord}. Drink's on you.",
      "Rounded up {n} in {steps} {stepWord}. Time to ride out."
    ],
    winFast: [
      "{n} in {steps} {stepWord} (figured on {max}). Fastest algorithm west of the Mississippi.",
      "Beat my own bounty: {n} in {steps} {stepWord}."
    ],
    winSingleClick: [
      "One shot from the hip. {n}. Write a ballad about that one.",
      "Bullseye on the first draw. {n}."
    ],
    bluff: [
      "Whoa there, outlaw. You got aces up your sleeve—bounds crossed ({l} > {r}).",
      "I don't mind losin', partner, but I do mind crooked cards ({l} > {r})."
    ]
  },

  wolverine: {
    id: "wolverine",
    name: "Wolverine",
    shortName: "Logan",
    tag: "GRUMPY CO-HOST",
    accent: "#f2c12e",
    accentDark: "#a17d09",
    badgeText: "#14120a",
    image: "assets/wolverine.svg",
    fallbackBg: "linear-gradient(135deg, #2b240c, #141418)",
    statusLabels: {
      idle: "ANNOYED",
      thinking: "SNIKT.",
      close: "ALMOST DONE",
      won: "FINISHED",
      bluff: "CLAWS OUT",
      cameo: "DONE WITH WADE"
    },
    greeting: [
      "Wade dragged me in here and I'm already regretting it. Give me two numbers, bub.",
      "Let's make this quick. I didn't sharpen these claws to play twenty questions."
    ],
    start: [
      "{count} numbers. Fine. I'll slice it in half till there's nothing left—{max} steps tops.",
      "Worst case is {max}. Don't waste my time and we'll get through this."
    ],
    reversed: [
      "You typed 'em backwards. Fixed it to [{l}, {r}]. Focus.",
      "Swapped to [{l}, {r}]. Not paying me enough to read backwards."
    ],
    single: [
      "Seriously? One number? It's {n}. I'm leaving.",
      "{n}. Next time actually pick a range."
    ],
    swapIn: [
      "Finally. Somebody shut Wade up. Where were we?",
      "Alright, step aside. Let's finish the math before I lose my mind."
    ],
    guess: [
      "Snikt. Cut the range right down the middle. {mid}?",
      "Don't stall. Is your number lower, higher, or {mid}?",
      "Getting closer. Tell me where {mid} stands.",
      "Binary search. Simple, brutal, effective. What about {mid}?"
    ],
    close: [
      "Almost over. {rem} left. Finally.",
      "Cornered it. Don't mess up the answer now."
    ],
    undo: [
      "Stepping back one. Watch where you click, bub.",
      "Fixed it. Try paying attention this round."
    ],
    win: [
      "{n}. {steps} {stepWord}. We're done here.",
      "Told you. {n}. Grabbing a drink now."
    ],
    winFast: [
      "{n} in {steps} {stepWord}. Expected {max}. Wade still owes me twenty bucks.",
      "Faster than advertised. {n}, {steps} {stepWord}."
    ],
    winSingleClick: [
      "First try. {n}. Even I'm impressed—don't tell anyone.",
      "One shot. {n}. Guess we don't need Wade after all."
    ],
    bluff: [
      "*snikt* Don't lie to me, bub. Lower bound {l} passed upper bound {r}.",
      "You just broke the math ({l} > {r}). One of those answers was fake."
    ]
  }
};

// Occasional crisp banter interruption (never overwrites the current turn's guess).
window.CAMEOS = {
  fromWolverine: [
    "Logan (off-screen): Stop monologuing and just take the midpoint, Wade.",
    "Logan (off-screen): If you miss this in O(log n), I'm throwing the laptop out the window.",
    "Logan (off-screen): Yeah, yeah, very clever. Pick the next number already."
  ],
  fromDeadpool: [
    "Wade (off-screen): Look at Logan doing actual math! Someone call Xavier!",
    "Wade (off-screen): Careful—he gets cranky if you make him use all the steps.",
    "Wade (off-screen): Ten bucks says Logan doesn't even know why we add +1 in mid."
  ]
};

// Special punchlines when the final answer lands on classic numbers.
window.EASTER_EGGS = {
  "69": "Of course it's 69. Real mature. I respect it, honestly.",
  "420": "420. I'd make a joke, but HR is already watching this repo.",
  "42": "42. The answer to life, the universe, and why you're still playing this.",
  "0": "Zero. Like my patience for linear search.",
  "7": "Seven. Bold, classic, mildly predictable.",
  "13": "Thirteen. Unlucky for you, effortless for binary search.",
  "666": "666? Easy, edgelord. It's just a number.",
  "100": "Right on 100. Living right on the edge of the range, huh?",
  "1": "Number 1. Either you love edges or you wanted me to suffer.",
  "1000000": "A clean million. Dr. Evil approves.",
  "2026": "2026—you literally just looked at your clock, didn't you?",
  "99": "99 problems and binary search solved it in O(log n)."
};
