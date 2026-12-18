import { playSound } from "./soundManager";

export const teleport = (player, teleportSound) => {
    const { x, y } = player.spawnPosition;
    playSound(player.scene, teleportSound);
    player.sprite.setPosition(x, y);
    player.sprite.setVelocity(0, 0);
    player.sprite.setAngularVelocity(0);
    player.sprite.setRotation(0)
}