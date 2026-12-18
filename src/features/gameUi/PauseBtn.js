import { addButtonEffect } from "../../utils/buttonAnimation.js";
import { lightVibration } from "../../utils/haptic.js";

export class PauseBtn {
    constructor(scene, atlas, sound) {
        this.scene = scene;
        this.atlas = atlas;
        this.sound = sound;
    }

    create() {
        this.pauseBtn = this.scene.add.image(
      0,
      0,
      this.atlas,
      'ui_btn_pause'
    ).setInteractive()
    .setDepth(10)
    .setScale(0.5);

    addButtonEffect(this.scene, this.pauseBtn, {
      soundKey: this.sound
    })

    this.isPaused = false
    this.positionPauseBtn();

    this.scene.scale.on('resize', this.positionPauseBtn, this);
    this.scene.events.once('shutdown', () => {
      this.scene.scale.off('resize', this.positionPauseBtn, this);
    })

    this.pauseBtn.on('pointerdown', () => {
      console.log('pause')
      lightVibration();
        this.isPaused =! this.isPaused;

        console.log('isPaused', this.isPaused)

      if (this.isPaused) {
        this.scene.matter.world.pause();
        this.scene.time.paused = true;
      } else {
        this.scene.matter.world.resume();
        this.scene.time.paused = false;
      }
  
    })
    }

    positionPauseBtn() {
      const { width, height } = this.scene.scale.gameSize;
      const designHeight = 900;
      const designWidth = designHeight * (width / height);
      
      this.pauseBtn.setPosition(
        designWidth - 60,
        60
      )
    }
}
