export const teleport = (player) => {
    const { x, y } = player.spawnPosition;

    player.sprite.setPosition(x, y);
    player.sprite.setVelocity(0, 0);
    player.sprite.setAngularVelocity(0);
    player.sprite.setRotation(0)
}