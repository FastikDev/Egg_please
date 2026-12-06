import { ATLAS_KEYS } from "../../common/assets.js"

export const createCoinUi = (scene, config) => {
    const camera = scene.cameras.main;
    const coins = [0, 1, 2].map(() => {
        return scene.add.image(0, 0, ATLAS_KEYS.COIN, 'coin_1')
            .setScale(config.scale)
            .setAlpha(0.5)
            .setScrollFactor(config.scrollFactor ?? 0)
            .setOrigin(0.5, 0)
            .setDepth(5)
    })

    const positionCoins = () => {
        const zoom = camera.zoom || 1;

        coins.forEach((coin, index) => {
            coin.setPosition(
                camera.centerX + ((index - 1) * config.spacing) / zoom,
                camera.centerY + (config.y - camera.height / 2) / zoom
            );
        });
    };

    positionCoins();

    if (!config.manualPosition) {
        positionCoins()

        scene.events.once('postupdate', positionCoins);
        scene.scale.on('resize', positionCoins);
        scene.events.once('shutdown', () => {
        scene.scale.off('resize', positionCoins);
    }); 
  }
    return coins;
}
