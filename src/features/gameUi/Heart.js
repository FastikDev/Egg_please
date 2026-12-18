import { playSound } from "../../utils/soundManager.JS";

export default class Heart {
    constructor(scene, animations, atlas, sound) {
        this.scene = scene;
        this.animations = animations;
        this.atlas = atlas;
        this.sound = sound;
    }
     
    create() {
        const camera = this.scene.cameras.main;

        this.hearts = [0, 1, 2].map((index) => {
            return this.scene.add.sprite(
                0,
                0,
                this.atlas,
                'heart_1'
            ).setOrigin(0).setScrollFactor(0).setDepth(5).setScale(0.35);
        })
        const positionHearts = () => {
            const zoom = camera.zoom || 1;
            const viewportTopY = 25;

            this.hearts.forEach((heart, index) => {
                heart.setPosition(
                    (25 - camera.width / 2) / zoom + camera.centerX,
                    camera.centerY + (viewportTopY -  camera.height / 2) / zoom
                );
                heart.x += index * 40 / zoom;
            });
        };

        positionHearts();
        this.scene.events.once('postupdate', positionHearts);
        this.scene.scale.on('resize', positionHearts);
        this.scene.events.once('shutdown', () => {
            this.scene.scale.off('resize', positionHearts);
        })

        return this;
    }

    updateHeartUi (damage) {
  const heart = this.hearts[damage - 1];

  if (!heart) return;

  heart.play(this.animations, true);
  playSound(this.scene, this.sound);
}
}