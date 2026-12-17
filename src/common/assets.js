export const ASSETS_KEYS = Object.freeze({
    BACKGROUND: 'BACKGROUND',
    MAINBACROUND: 'MAINBACKGROUND',
    GROUND: 'GROUND',
    MIDLE_DECORATION: 'MIDLE_DECORATION',
    SMALL_DECORATION: 'SMALL_DECORATION',
});

export const ATLAS_KEYS = Object.freeze({
    BRIDGE: 'BRIDGE',
    COIN: 'COIN',
    SPRING: 'SPRING',
    MENU: 'MENU',
    PLAYER: 'PLAYER',
    HEART: 'HEART',
    FINGER: 'FINGER',
    DUST: 'DUST',
    SETTING: 'SETTING',
});

export const SOUNDS_KEYS = Object.freeze({
  MENU: 'MENU',
  GAME: 'GAME',
  DEATH: 'DEATH',
  SPRING: 'SPRING',
  COIN: 'COIN',
  LOSE: 'LOSE',
  VIKTORY: 'VIKTORY',
  HEART: 'HEART',
  BUTTON: 'BUTTON',
  ACTIVATED: 'ACTIVATED',
  DEACTIVATED: 'DEACTIVATED',
  TELEPORT: 'TELEPORT',
  STONE: 'STONE',
  TRANSITION: 'TRANSITION',
  PLANK: 'PLANK',
  SPEED: 'SPEED',
  LANDING: 'LANDING',
  TOGGLE: 'TOGGLE',
})

export const IMAGE_ASSETS = [
    {
        assetsKey: ASSETS_KEYS.BACKGROUND,
        path: 'assets/levels/level1/bg.png'
    },
    {
        assetsKey: ASSETS_KEYS.MAINBACROUND,
        path: 'assets/mainMenu/menuBg.png'
    },
    {
        assetsKey: ASSETS_KEYS.GROUND,
        path: 'assets/levels/level1/ground.png'
    },
    {
        assetsKey: ASSETS_KEYS.MIDLE_DECORATION,
        path: 'assets/levels/level1/midle_decorations.png'
    },
    {
        assetsKey: ASSETS_KEYS.SMALL_DECORATION,
        path: 'assets/levels/level1/small_decorations.png'
    }
];

export const ATLAS_LIST = [
    {
        key: ATLAS_KEYS.BRIDGE,
        path: 'assets/levels/level1/bridge/bridge.png',
        json: 'assets/levels/level1/bridge/bridge.json'
    },
    {
        key: ATLAS_KEYS.COIN,
        path: 'assets/levels/level1/coin/coin.png',
        json: 'assets/levels/level1/coin/coin.json'
    },
    {
        key: ATLAS_KEYS.PLAYER,
        path: 'assets/player/player.png',
        json: 'assets/player/player.json'
    },
    {
        key: ATLAS_KEYS.HEART,
        path: 'assets/player/heart.png',
        json: 'assets/player/heart.json' 
    },
    {
        key: ATLAS_KEYS.SPRING,
        path: 'assets/mechanisms/touched/spring.png',
        json: 'assets/mechanisms/touched/spring.json'
    },
    {
        key: ATLAS_KEYS.MENU,
        path: 'assets/menu/menu.png',
        json: 'assets/menu/menu.json'
    },
    {
        key: ATLAS_KEYS.SETTING,
        path: 'assets/menu/settings.png',
        json: 'assets/menu/settings.json'
    },
    {
        key: ATLAS_KEYS.FINGER,
        path: 'assets/finger/finger.png',
        json: 'assets/finger/finger.json'
    },
    {
        key: ATLAS_KEYS.DUST,
        path: 'assets/effects/dust/dust.png',
        json: 'assets/effects/dust/dust.json'
    }
];

export const SOUNDS_ASSETS = [
    {
        key: SOUNDS_KEYS.COIN,
        path: 'assets/sounds/coin.mp3'
    },
    {
        key: SOUNDS_KEYS.DEATH,
        path: 'assets/sounds/death.mp3'
    },
    {
        key: SOUNDS_KEYS.VIKTORY,
        path: 'assets/sounds/viktory.mp3'
    },
    {
        key: SOUNDS_KEYS.HEART,
        path: 'assets/sounds/heart.mp3'
    },
    {
        key: SOUNDS_KEYS.LOSE,
        path: 'assets/sounds/lose.mp3'
    },
    {
        key: SOUNDS_KEYS.MENU,
        path: 'assets/sounds/mainTheme.mp3'
    },
    {
        key: SOUNDS_KEYS.SPRING,
        path: 'assets/sounds/spring.mp3'
    },
    {
        key: SOUNDS_KEYS.BUTTON,
        path: 'assets/sounds/btnSound.mp3'
    },
    {
        key: SOUNDS_KEYS.ACTIVATED,
        path: 'assets/sounds/activated.mp3'
    },
    {
        key: SOUNDS_KEYS.DEACTIVATED,
        path: 'assets/sounds/deactivated.mp3'
    },
    {
        key: SOUNDS_KEYS.STONE,
        path: 'assets/sounds/stone.mp3'
    },
    {
        key: SOUNDS_KEYS.TELEPORT,
        path: 'assets/sounds/teleport.mp3'
    },
    {
        key: SOUNDS_KEYS.TRANSITION,
        path: 'assets/sounds/transition.mp3'
    },
    {
        key: SOUNDS_KEYS.PLANK,
        path: 'assets/sounds/plank.mp3'
    },
    {
        key: SOUNDS_KEYS.GAME,
        path: 'assets/sounds/gameTheme.mp3'
    },
    {
        key: SOUNDS_KEYS.SPEED,
        path: 'assets/sounds/dust_speed.mp3'
    },
    {
        key: SOUNDS_KEYS.LANDING,
        path: 'assets/sounds/dust_landing.mp3'
    },
    {
        key: SOUNDS_KEYS.TOGGLE,
        path: 'assets/sounds/toggle.mp3'
    }
]