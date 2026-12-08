import Phaser from '../lib/phaser.js'
import { ATLAS_KEYS, SOUNDS_KEYS } from "../common/assets.js";
import { ANIMATIONS } from "../config/animationConfig.js";
import { handleWallCollision } from '../utils/collisions.js';
import { DustEffects } from './effects/DustEffects.js';

export class Player {
    constructor(scene, position, callbacks = {}) {
        this.scene = scene;
        this.callbacks = callbacks;

        this.animations = ANIMATIONS;
        this.damage = 0;
        this.isDead = false;
        this.windSpeed = 5;

        this.sprite = scene.matter.add.sprite(
            position.x,
            position.y,
            ATLAS_KEYS.PLAYER,
            'egg_1'
        ).setScale(0.18).setInteractive();

        this.createBody();
        this.setPhysics();
        this.setControls();
        handleWallCollision(this, SOUNDS_KEYS.STONE, SOUNDS_KEYS.TELEPORT);

        this.dustEffects = new DustEffects(scene, this, this.animations);
    }

    createBody() {
        const halfWidth = this.sprite.displayWidth / 2;
        const halfHeight = this.sprite.displayHeight / 2;

        this.sprite.setBody({
            type: 'fromVertices',
            verts: [
                { x: 0, y: -halfHeight },

                { x: halfWidth * 0.3, y: -halfHeight * 0.85 },
                { x: halfWidth * 0.65, y: -halfHeight * 0.55 },
                { x: halfWidth * 0.9, y: -halfHeight * 0.2},

                { x: halfWidth, y: halfHeight * 0.16 },
                { x: halfWidth * 0.92, y: halfHeight * 0.5 },
                { x: halfWidth * 0.65, y: halfHeight * 0.8 },
                { x: 0, y: halfHeight },

                { x: -halfWidth * 0.65, y: halfHeight * 0.8 },
                { x: -halfWidth * 0.92, y: halfHeight * 0.5 },
                { x: -halfWidth, y: halfHeight * 0.15 },

                { x: -halfWidth * 0.9, y: -halfHeight * 0.2 },
                { x: -halfWidth * 0.65, y: -halfHeight * 0.55 },
                {x: -halfWidth * 0.3, y: -halfHeight * 0.85}
            ]
        });
    }

    setPhysics() {
        this.sprite.setFriction(0.1, 0.5, 0.1);
        this.sprite.setFrictionAir(0.001);
        this.sprite.setBounce(0);
        this.sprite.setFixedRotation(false);
        this.sprite.setMass(2.5)
    }

    setControls() {
      this.sprite.on('pointerdown', (pointer) => {
      pointer.event.stopPropagation();
      if (this.isDead) return;
      this.callbacks.onTap?.();
      this.sprite.setVelocityX(this.windSpeed);
      this.sprite.setAngularVelocity(0.15);
    })
    }

    destroy() {
        this.dustEffects?.destroy();
        this.sprite.destroy();
    }
}