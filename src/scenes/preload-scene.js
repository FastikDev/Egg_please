import Phaser from '../lib/phaser.js';
import { SCENE_KEYS } from '../common/scene-keys.js';
import { ASSETS_KEYS, ATLAS_KEYS, SOUNDS_KEYS, IMAGE_ASSETS, ATLAS_LIST, SOUNDS_ASSETS } from '../common/assets.js';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({
      key: SCENE_KEYS.PRELOAD_SCENE
    })
  }
  preload() {
    this.load.tilemapTiledJSON(
      'level1',
      'assets/levels/level1/level1.json'
    );

    IMAGE_ASSETS.forEach((asset) => {
      this.load.image(asset.assetsKey, asset.path)
    });

    ATLAS_LIST.forEach((atlas) => {
      this.load.atlas(atlas.key, atlas.path, atlas.json)
    });

    SOUNDS_ASSETS.forEach((sound) => {
      this.load.audio(sound.key, sound.path)
    });
  }

  create() {
    this.scene.start(SCENE_KEYS.MAIN_SCENE);
  }
}