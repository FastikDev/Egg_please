import LevelBuilder from './levelsBuilder.js';
import { Coins } from './collectebles/Coins.js';
import { Player } from '../entities/Player.js';
import { Mechanisms } from '../features/mechanisms/Mechanisms.js';
import { Bridge } from '../features/physics-objects/Bridge/Bridge.js';
import { handleCoinCollision, handleFinish } from '../utils/collisions.js';
import { lightVibration } from '../utils/haptic.js';

 const TILED_SCALE = 0.25

export default class Levels {
    constructor(scene, config) {
        this.scene = scene
        this.config = config
        this.physicsObject = []
    }

    create({ gameUi, hints, animations, tuturialState, onPlayerDeath, resultSceneKey }) {
        this.LevelBuilder = new LevelBuilder(this.scene);
        this.LevelBuilder.create(this.config.levelKey, this.config.worldKey);

        this.spawnPosition = this.getStartPosition();

        this.player = new Player(this.scene, this.spawnPosition, {
            onTap: () => {
                lightVibration();
                hints.hide('egg')
            },
            onDamage: (damage) => gameUi.hearts.updateHeartUi(damage),
            onDeath: onPlayerDeath
        });

        this.player.spawnPosition = this.spawnPosition;

        this.coins = new Coins(this.scene, animations, this.player, gameUi.coins);
        this.coins.create();

        handleCoinCollision(
            this.scene,
            this.coins.coins,
            this.player,
            (coin) => this.coins.collectedCoin(coin)
        );

        this.mechanisms = new Mechanisms(
            this.scene,
            this.player,
            hints,
            animations,
            this.config.mechamisms,
            tuturialState
        ).create();

        this.physicsObject = this.config.physics.map(({ key, ...config}) => {
            if (key === 'bridge') {
                return new Bridge(this.scene, config, this.player).create();
            }
        });

        this.setCameraBounds();
        handleFinish(resultSceneKey, this.scene, this.player)

        return this;
    }

    getStartPosition() {
        const collisionLayer = this.LevelBuilder.getCollisionLayer();
        const start = this.LevelBuilder.getCollisionLayer().objects.find(obj => obj.name === 'start');

        return {
            x: ((collisionLayer.x ?? 0) + start.x) * TILED_SCALE,
            y: ((collisionLayer.y ?? 0) + start.y) * TILED_SCALE
        }
    }

    setCameraBounds() {
        const map = this.LevelBuilder.getMap();
        const camera = this.scene.cameras.main;
        const worldWidth = map.widthInPixels * TILED_SCALE;
        const worldHeight = map.heightInPixels * TILED_SCALE;

        camera.setBounds(0, 0, worldWidth, worldHeight);

        const updateCamera = () => {
            const heightFitZoom = this.scene.scale.gameSize.height / 900;
            const widthFitZoom = camera.width / worldWidth;

            camera.setZoom(Math.max(heightFitZoom, widthFitZoom));
            camera.centerOn(worldWidth / 2, worldHeight / 2);
        };

        updateCamera();
        this.scene.scale.on('resize', updateCamera);
        this.scene.events.once('shutdown', () => {
            this.scene.scale.off('resize', updateCamera);
        });
    }

    update() {
        this.physicsObject.forEach(object => object?.update())
    }

    destroy() {
        this.player?.destroy();
    }
}
