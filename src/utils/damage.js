import Phaser from '../lib/phaser.js'
import { SOUNDS_KEYS } from '../common/assets.js'
import { ANIMATIONS } from '../config/animationConfig.js'
import { heavyVibration } from './haptic.js';
import { playSound } from './soundManager.js';

export const handleEnergy = (player, collision) => {
    const { x, y } = player.sprite.body.velocity;
    const speed = x + collision.x + y * collision.y;

    return (player.sprite.body.mass * speed ** 2) / 2;
}

export const damageEgg = (player) => {
    if (player.isDead) return;

    player.damage++;
    player.callbacks.onDamage?.(player.damage);

    if (player.damage >= 4) {
        player.sprite.setPosition(
            player.sprite.x,
            player.sprite.y + 2
        )
        handleDead(player)
        return;
    }
    player.sprite.setFrame(`egg_${player.damage}`)
}

export const handleDead = (player) => {
    if (player.isDead) return;

    heavyVibration();

    player.sprite.setVelocity(0, 0)
    player.sprite.setAngularVelocity(0)
    player.sprite.setRotation(0)
    player.sprite.setStatic(true)

    player.sprite.play(ANIMATIONS.death.key, true);
    playSound(player.scene, SOUNDS_KEYS.DEATH)

    if (player.sprite.frame.name === 'egg_5') {
        player.sprite.setPosition(
            player.sprite.x,
            player.sprite.y + 40
        )
    }

    player.sprite.once(
        Phaser.Animations.Events.ANIMATION_COMPLETE,
        () => player.callbacks.onDeath?.()
    )
}
