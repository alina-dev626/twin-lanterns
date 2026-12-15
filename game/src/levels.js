// levels.js — the Twin Lanterns campaign: six scenes, rising difference
// counts, shrinking clocks. Each difference names the visual change the
// twin panel makes (see scenes.js) and where a player may click to claim it
// (panel space 640x480, radius in panel pixels).

export const LEVELS = [
  {
    id: 'harbor', scene: 'harbor', name: 'Harbor Dawn', icon: '⚓',
    tagline: 'Fishing boats, one lighthouse, and a cat who changed coats.',
    time: 150, hints: 3,
    diffs: [
      { id: 'sun-color', x: 150, y: 108, r: 44, label: 'The sun blushed pink' },
      { id: 'bird-extra', x: 440, y: 140, r: 34, label: 'An extra gull joined the flock' },
      { id: 'lighthouse-stripe', x: 577, y: 300, r: 42, label: 'The lighthouse stripe turned teal' },
      { id: 'window-dark', x: 74, y: 292, r: 40, label: 'Two harbor windows went dark' },
      { id: 'flag-color', x: 112, y: 336, r: 36, label: 'The dock flag changed color' },
      { id: 'boat-missing', x: 448, y: 340, r: 46, label: 'A sailboat slipped away' },
      { id: 'cat-color', x: 214, y: 414, r: 38, label: 'The dock cat turned grey' },
    ],
  },
  {
    id: 'market', scene: 'market', name: 'Night Market', icon: '🏮',
    tagline: 'Lanterns, steam and sweets — something is off at every stall.',
    time: 170, hints: 3,
    diffs: [
      { id: 'moon-crescent', x: 556, y: 74, r: 44, label: 'The moon slimmed to a crescent' },
      { id: 'lantern-color', x: 320, y: 168, r: 42, label: 'The grand lantern turned blue' },
      { id: 'awning-color', x: 124, y: 288, r: 88, label: 'The stall awning swapped its stripes' },
      { id: 'sign-shape', x: 320, y: 232, r: 40, label: 'The star sign became a sun disc' },
      { id: 'hat-missing', x: 262, y: 398, r: 36, label: 'A shopper lost his hat' },
      { id: 'balloon-missing', x: 406, y: 332, r: 48, label: 'The red balloon floated off' },
      { id: 'cat-on-stall', x: 516, y: 334, r: 40, label: 'A cat claimed the dessert stall' },
      { id: 'umbrella-color', x: 512, y: 430, r: 46, label: 'The cart umbrella turned green' },
      { id: 'steam-less', x: 128, y: 312, r: 48, label: 'The soup steam thinned out' },
    ],
  },
  {
    id: 'garden', scene: 'garden', name: 'Garden Tea', icon: '🫖',
    tagline: 'Afternoon tea under the apple tree, served with small mysteries.',
    time: 170, hints: 3,
    diffs: [
      { id: 'cloud-extra', x: 262, y: 128, r: 52, label: 'A new cloud drifted in' },
      { id: 'apple-missing', x: 104, y: 216, r: 36, label: 'One apple was picked' },
      { id: 'birdhouse-roof', x: 548, y: 240, r: 42, label: 'The birdhouse got a teal roof' },
      { id: 'teapot-color', x: 292, y: 320, r: 46, label: 'The teapot turned violet' },
      { id: 'cup-extra', x: 414, y: 338, r: 36, label: 'A third guest is expected' },
      { id: 'butterfly-color', x: 467, y: 205, r: 40, label: 'The butterfly changed its wings' },
      { id: 'can-moved', x: 495, y: 432, r: 58, label: 'The watering can wandered off' },
      { id: 'fence-plank', x: 317, y: 368, r: 34, label: 'One fence plank was repainted' },
      { id: 'flower-missing', x: 596, y: 446, r: 36, label: 'A flower was plucked' },
    ],
  },
  {
    id: 'shrine', scene: 'shrine', name: 'Mountain Shrine', icon: '⛩️',
    tagline: 'Dusk on the mountain; the foxes are keeping secrets.',
    time: 190, hints: 3,
    diffs: [
      { id: 'moon-moved', x: 105, y: 82, r: 48, label: 'The moon slid sideways' },
      { id: 'snowcap-big', x: 500, y: 162, r: 52, label: 'Fresh snow widened the peak cap' },
      { id: 'pine-missing', x: 586, y: 382, r: 50, label: 'A pine vanished from the slope' },
      { id: 'bell-missing', x: 320, y: 292, r: 36, label: 'The shrine bell is gone' },
      { id: 'torii-banner', x: 320, y: 394, r: 40, label: 'A banner appeared on the gate' },
      { id: 'path-stone', x: 320, y: 450, r: 36, label: 'One path stone turned gold' },
      { id: 'stone-lantern-dark', x: 388, y: 406, r: 40, label: 'A stone lantern went dark' },
      { id: 'fox-scarf', x: 418, y: 434, r: 38, label: 'The right fox swapped scarves' },
      { id: 'flag-color', x: 180, y: 304, r: 38, label: 'One prayer flag turned pink' },
      { id: 'fireflies-extra', x: 166, y: 434, r: 52, label: 'Fireflies gathered by the pines' },
    ],
  },
  {
    id: 'snow', scene: 'snow', name: 'Snow Village', icon: '⛄',
    tagline: 'A quiet village, a proud snowman, and eleven little lies.',
    time: 200, hints: 3,
    diffs: [
      { id: 'moon-crescent', x: 84, y: 76, r: 44, label: 'The moon slimmed to a crescent' },
      { id: 'big-star', x: 540, y: 70, r: 38, label: 'One star grew bold' },
      { id: 'smoke-less', x: 142, y: 188, r: 46, label: 'The chimney smoke thinned' },
      { id: 'wreath-missing', x: 92, y: 330, r: 38, label: 'The door wreath is missing' },
      { id: 'roof-snow-missing', x: 526, y: 246, r: 54, label: 'Snow slid off the blue house roof' },
      { id: 'ornament-color', x: 420, y: 330, r: 34, label: 'The top ornament turned blue' },
      { id: 'lamp-dark', x: 356, y: 340, r: 38, label: 'The street lamp went out' },
      { id: 'carrot-missing', x: 161, y: 361, r: 34, label: 'The snowman lost his nose' },
      { id: 'scarf-color', x: 150, y: 378, r: 38, label: 'The snowman swapped scarves' },
      { id: 'kid-hat', x: 262, y: 410, r: 36, label: "A child's hat turned green" },
      { id: 'sled-color', x: 505, y: 445, r: 46, label: 'The sled was repainted violet' },
    ],
  },
  {
    id: 'observatory', scene: 'observatory', name: 'Star Observatory', icon: '🔭',
    tagline: 'The final watch: planets, an owl, and a sky full of edits.',
    time: 220, hints: 3,
    diffs: [
      { id: 'big-star-color', x: 70, y: 66, r: 38, label: 'The great star turned ember-orange' },
      { id: 'small-planet-color', x: 116, y: 150, r: 38, label: 'The small planet blushed pink' },
      { id: 'comet-missing', x: 215, y: 90, r: 52, label: 'The comet streaked away' },
      { id: 'constellation-extra', x: 452, y: 96, r: 38, label: 'A new star joined the constellation' },
      { id: 'planet-ring-missing', x: 520, y: 112, r: 56, label: 'The ringed planet lost its ring' },
      { id: 'satellite-missing', x: 187, y: 200, r: 48, label: 'The satellite drifted off' },
      { id: 'dome-flag', x: 335, y: 218, r: 36, label: 'The dome flag changed color' },
      { id: 'dome-window-dark', x: 271, y: 375, r: 38, label: 'An observatory window went dark' },
      { id: 'cabin-smoke-less', x: 152, y: 342, r: 44, label: 'The cabin smoke thinned' },
      { id: 'telescope-color', x: 510, y: 386, r: 50, label: 'The telescope turned rose-red' },
      { id: 'owl-missing', x: 596, y: 405, r: 42, label: 'The owl flew from its branch' },
      { id: 'lantern-color', x: 420, y: 436, r: 38, label: 'The path lantern turned pink' },
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((n, l) => n + l.diffs.length, 0);
