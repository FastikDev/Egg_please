import { ATLAS_KEYS, SOUNDS_KEYS } from "../../common/assets.js";
import { playSound } from "../../utils/soundManager.js";

export class Coins {
    constructor(scene, animations, player, coinUi) {
        this.scene = scene;
        this.animations = animations;
        this.player = player;
        this.coinUi = coinUi;
    }

    create() {
        this.coins = [
            this.createCoin(610, 270, 0),
            this.createCoin(868, 540, 1),
            this.createCoin(1150, 600, 2)
        ]
        
    }

    createCoin(x, y, uiIndex) {
        const coin = this.scene.matter.add.sprite(
            x,
            y,
            ATLAS_KEYS.COIN,
            'coin_1',
            { label: 'coin' }
        )
        coin.setStatic(true);
        coin.setSensor(true);
        coin.setScale(0.2);
        coin.uiIndex = uiIndex;

        return coin;
    }

    collectedCoin(coin) {
        const indices = this.getCollectedCoinIndex();
        if (indices.includes(coin.uiIndex)) return;

        this.scene.registry.set(
            'colectedCoin',
            [...indices, coin.uiIndex]
        )

        this.coinUi[coin.uiIndex]?.setAlpha(1);
        this.collectedCoins++;
        this.coins = this.coins.filter(item => item !== coin);

        coin.setPosition(coin.x, coin.y - 40);
        coin.anims.play(this.animations.coin.key, true);
        
        playSound(this.scene, SOUNDS_KEYS.COIN);

        coin.once('animationcomplete-coin_rotate', () => {
            coin.destroy()
        });
    }

    getCoins() {
        return this.collectedCoins;
    }

    getCollectedCoinIndex() {
        return this.coinUi.reduce((result, coin, index) => {
            if (coin.alpha === 1) result.push(index);
            return result
        }, [])
    }    
}
