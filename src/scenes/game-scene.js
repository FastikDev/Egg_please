import Phaser from '../lib/phaser.js';
import { SCENE_KEYS } from '../common/scene-keys.js';
import Levels from '../levels/level.js'
import { GameUi } from '../features/gameUi/GameUi.js';
import { HintManager } from '../features/Hints/Hint.js';
import { TutorialState } from '../features/Hints/TutorialState.js';
import { addAnimation } from '../utils/animations.js'
import { setupAdaptiveCamera } from '../utils/adapriveCamera.js';
import { revealEggTransmition } from '../utils/effects.js';
import { LEVELS_CONFIG } from '../config/levelsConfig.js';
import { ANIMATIONS } from '../config/animationConfig.js';
import { SOUNDS_KEYS } from '../common/assets.js';
import { getSettings } from '../utils/gameSettings.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({
      key: SCENE_KEYS.GAME_SCENE
    })
  }

  init(data) {
    this.showEggTransition = data?.eggTransition ?? false;
    this.levelKey = data?.levelKey;
  }

  create() {
    setupAdaptiveCamera(this);

   

    const levelConfig = LEVELS_CONFIG.find(({ levelKey }) => levelKey === this.levelKey);

    if (!this.sound.get(SOUNDS_KEYS.GAME)) {
      this.gameMusic = this.sound.add(SOUNDS_KEYS.GAME, {
        loop: true,
        volume: 0.3 * getSettings().musicVolume
      })

      this.gameMusic.play();
  }

    this.animations = ANIMATIONS;
    addAnimation(this, this.animations);

    this.registry.set('collectedCoin', [])

    this.gameUi = new GameUi(this).create();

    this.hints = new HintManager(this, [
      {id: 'egg', x: 53, y: 295, delay: 2000 },
      {id: 'spring', x: 395, y: 520, manual: true }
    ])

    if (!this.game.registry.has('tutorialState')) {
      this.game.registry.set('tutorialState', new TutorialState())
    }

    this.tutorialState = this.game.registry.get('tutorialState')

    this.level = new Levels(this, levelConfig).create({
      gameUi: this.gameUi,
      hints: this.hints,
      animations: this.animations,
      tuturialState: this.tutorialState,
      onPlayerDeath: () => {
        this.cameras.main.filters.internal.addBlur(0, 2, 2, 1);
        this.scene.pause();
        this.sound.stopAll();
        this.scene.launch(SCENE_KEYS.RESULT_SCENE, {
          type: 'lose',
          eggTransition: true
        });
      },
      resultSceneKey: SCENE_KEYS.RESULT_SCENE
    });

    this.events.once('shutdown', () => {
      this.level?.destroy();
    })

    if (this.showEggTransition) {
      revealEggTransmition(this);
    }
  }

  update() {
    this.level?.update();
  }
}
