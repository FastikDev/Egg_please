import Phaser from './lib/phaser.js';
import { SCENE_KEYS } from './common/scene-keys.js';
import { PreloadScene } from './scenes/preload-scene.js';
import { GameScene } from './scenes/game-scene.js';
import { ResultScene } from './scenes/result-scene.js';
import { MainScene } from './scenes/main-scene.js';
import { SettingsScene } from './scenes/setting-scene.js';

const gameConfig = {
  type: Phaser.WEBGL,
  pixelArt: false,
  roundPixels: true,
  antialias: true,
  scale: {
    parent: 'game-container',
    width: 1600,
    height: 900,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    mode: Phaser.Scale.RESIZE,
    orientation: Phaser.Scale.LANDSCAPE
  },
  backgroundColor: 'rgba(0, 0, 0, 0)',
  physics: {
    default: 'matter',
    matter: {
      gravity: {
        x: 0,
        y: 1
      },
      debug: false
    }
  },
};

const game = new Phaser.Game(gameConfig);

game.scene.add(SCENE_KEYS.PRELOAD_SCENE, PreloadScene);
game.scene.add(SCENE_KEYS.GAME_SCENE, GameScene);
game.scene.add(SCENE_KEYS.RESULT_SCENE, ResultScene);
game.scene.add(SCENE_KEYS.MAIN_SCENE, MainScene);
game.scene.add(SCENE_KEYS.SETTING, SettingsScene);
game.scene.start(SCENE_KEYS.PRELOAD_SCENE);
