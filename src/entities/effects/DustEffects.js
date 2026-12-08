import { ATLAS_KEYS, SOUNDS_KEYS } from "../../common/assets";
import { ANIMATIONS } from '../../config/animationConfig.js';

export class DustEffects {
    constructor(scene, player, animations) {
        this.scene = scene;
        this.player = player;
        this.sprite = player.sprite;

        this.animations = animations;

        this.airStartY = null;
        this.minLandingDistance = 30;

        this.groundContacts = new Set();
        this.wasAirborne = false;
        this.isSpeedPlaying = false;

        this.speedDust = scene.add.sprite(0, 0, ATLAS_KEYS.DUST, 'dust_1').setVisible(false).setScale(0.5);
        this.landingDust = scene.add.sprite(0, 0, ATLAS_KEYS.DUST, 'dust_8').setVisible(false).setScale(0.5);

        this.landingDust.on('animationcomplete', () => {
            this.landingDust.setVisible(false)
        });

        scene.matter.world.on('collisionstart', this.handleCollisionStart, this);
        scene.matter.world.on('collisionend', this.handleCollisionEnd, this);
        scene.events.on('update', this.update, this);
    }

    getBobyLabel(body) {
        return body.parent?.label || body.label;
    }

    isPlayerCollision(pair) {
        const playerBody = this.sprite.body.parent || this.sprite.body;
        const bodyA = pair.bodyA.parent || pair.bodyA;
        const bodyB = pair.bodyB.parent || pair.bodyB;

        return bodyA === playerBody || bodyB === playerBody;
    }

    isGroundCollision(pair) {
        return [
            this.getBobyLabel(pair.bodyA),
            this.getBobyLabel(pair.bodyB)
        ].includes('ground')
    }

    getGroundPairId(pair) {
        return pair.id;
    }

    handleCollisionStart(event) {
        event.pairs.forEach(pair => {
            if (!this.isPlayerCollision(pair)) return;
            if(!this.isGroundCollision(pair)) return;

            const wasGrounded = this.groundContacts.size > 0;

            this.groundContacts.add(this.getGroundPairId(pair));

            if(!wasGrounded && this.wasAirborne) {
                const fallDistance = this.sprite.y - this.airStartY;

                if (fallDistance >= this.minLandingDistance) {
                    this.playLandingDust()
                }

                this.wasAirborne = false;
                this.airStartY = null;
            }
        })
    }

    handleCollisionEnd(event) {
        event.pairs.forEach(pair => {
            if (!this.isPlayerCollision(pair)) return;
            if(!this.isGroundCollision(pair)) return;

            this.groundContacts.delete(this.getGroundPairId(pair))
        })
    }

    update() {

        if (this.player.isDead) {
            this.stopSpeedDust();
            return;
        }

        const { x, y } = this.sprite.body.velocity;
        const isGrounded = this.groundContacts.size > 0;

        if (!isGrounded && Math.abs(y) > 1.5) {
            if (!this.wasAirborne) {
                this.airStartY = this.sprite.y;
            }
            this.wasAirborne = true;
        }

        const isMovingFast = isGrounded && Math.abs(x) >= 3;

        if (isMovingFast) {
            this.playSpeedDust()
        } else {
            this.stopSpeedDust()
        }

        if (this.isSpeedPlaying) {
            this.positionSpeedDust()
        }
    }

    playSpeedDust() {
        if (this.isSpeedPlaying) return;

        this.isSpeedPlaying = true;

        this.speedDust.setVisible(true).play(this.animations.speed_dust.key, true);

        this.scene.sound.play(SOUNDS_KEYS.SPEED)
    }

    stopSpeedDust() {
        if (!this.isSpeedPlaying) return;

        this.isSpeedPlaying = false;

        this.speedDust.setVisible(false).anims.stop()
    }

    positionSpeedDust() {
        const directions = Math.sign(this.sprite.body.velocity.x);

        this.speedDust.setPosition(
            this.sprite.x - directions * this.sprite.displayWidth * 0.4,
            this.sprite.y + this.sprite.displayHeight * 0.35
        ).setFlipX(directions < 0);
    }

    playLandingDust() {
        this.landingDust.setPosition(
            this.sprite.x,
            this.sprite.y + this.sprite.displayHeight * 0.4
        ).setVisible(true).setFlipX(this.sprite.body.velocity.x < 0).play(this.animations.lend_dust.key, true);

        this.scene.sound.play(SOUNDS_KEYS.LANDING)
    }

    destroy() {
        const world = this.scene.matter?.world;

        world?.off('collisionstart', this.handleCollisionStart, this);
        world?.off('collisionend', this.handleCollisionEnd, this);
        this.scene.events.off('update', this.update, this);

        this.speedDust.destroy();
        this.landingDust.destroy();
    }
}