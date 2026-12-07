// The astral altar's project in one scene: the monoliths feed the altar, the torii stands behind, a red beacon and a violet one on either side.
(window.MODELS = window.MODELS || {})['art/astral'] = {parts: [
  {model: 'art/altar', scene: 'art/altar/scene'},
  {model: 'art/monoliths', scene: 'art/monoliths/scene'},
  {model: 'art/torii', scene: 'art/torii/scene', at: [0, 0, 150]},
  {model: 'art/game_beacon', scene: 'art/game_beacon/scene', at: [-130, 0, 40], turn: -30},
  {model: 'art/game_beacon', scene: 'art/game_beacon_violet/scene', at: [130, 0, 40], turn: 30},
]};
