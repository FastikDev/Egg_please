import Phaser from '../lib/phaser.js'
import { SCENE_KEYS } from "../common/scene-keys.js";
import { ATLAS_KEYS, SOUNDS_KEYS } from "../common/assets.js";
import { addButtonEffect } from "../utils/buttonAnimation.js";
import { RESULT_CONFUG } from "../config/resultConfig.js";
import { revealEggTransmition } from '../utils/effects.js';
import { createCoinUi } from '../features/gameUi/coinUi.js';
import { setupAdaptiveCamera } from '../utils/adapriveCamera.js';
import { lightVibration } from '../utils/haptic.js';
import { playSound } from '../utils/soundManager.js';

export class ResultScene extends Phaser.Scene {
    constructor() {
        super({
            key: SCENE_KEYS.RESULT_SCENE,
            transparent: true
        })
    }

    init(data) {
        this.type = data?.type;
        this.showEggTransition = data?.eggTransition ?? false;
    }

    create() {
        setupAdaptiveCamera(this);
        this.config = RESULT_CONFUG[this.type];
        const { height } = this.scale;

        this.createPanel();
        this.createButtons();

        if (this.config.showCoins) {
            this.createCoins(height);
        }

        this.playResultSound()

        if(this.showEggTransition) {
            revealEggTransmition(this);
        }
    }

    createPanel() {
        this.panel = this.add.image(
            0,
            0,
            ATLAS_KEYS.MENU,
            this.config.panel
        ).setScale(0.5);
    }

    createButtons() {
        this.homeBtn = this.createButton(
            0,
            0,
            'ui_btn_home',
        );
        
        this.restartBtn = this.createButton(
            0,
            0,
            'ui_btn_restart'
        );

        if (this.config.buttons.includes('next')) {
            this.nextBtn = this.createButton(
                0,
                0,
                'ui_btn_next' 
            )
        }
        this.homeBtn.on('pointerdown', () => this.handleHome());
        this.restartBtn.on('pointerdown', () => this.handleRestart());
        this.nextBtn?.on('pointerdown', () => this.handleNext());

        this.positionResultUi();

        this.scale.on('resize', this.positionResultUi, this);
        this.events.once('shutdown', () => {
            this.scale.off('resize', this.positionResultUi, this);
        })
    }
    createButton(x, y, frame) {
        const button = this.add.image(
            x,
            y,
            ATLAS_KEYS.MENU,
            frame
        ).setScale(0.5).setInteractive();

        addButtonEffect(this, button, {
            soundKey: SOUNDS_KEYS.BUTTON
        });

        return button;
    }

    createCoins() {
         this.collectedCoins = this.registry.get('colectedCoin') ?? [];
        this.coinSpacing = 100;

        this.coinUi = createCoinUi(this, {
            spacing: this.coinSpacing,
            y: 0,
            scale: 0.4,
            manualPosition: true,
            scrollFactor: 1
        })


    this.coinUi.forEach((coin, index) => {
        coin.setAlpha(this.collectedCoins.includes(index) ? 1 : 0.5)
    })

    this.positionResultUi();
    }

    playResultSound() {
        playSound(this, this.config.sound);
    }

    handleHome() {
        lightVibration();
        this.time.delayedCall(100, () => {
            this.scene.start(SCENE_KEYS.MAIN_SCENE, {
                eggTransition: true
            })
        })
    }

    handleRestart() {
        lightVibration();
        this.time.delayedCall(100, () => {
            this.scene.stop(SCENE_KEYS.RESULT_SCENE);
            this.scene.stop(SCENE_KEYS.GAME_SCENE);
            this.scene.start(SCENE_KEYS.GAME_SCENE);
        })
    }

    handleNext() {
        lightVibration();
        console.log('NEXT')
    }

    positionResultUi() {
        const { width, height } = this.scale.gameSize;

        const designWidth = 900 * (width / height);
        const centerX = designWidth / 2;
        const centerY = 450;

        this.panel.setPosition(centerX, centerY);

        const buttonY = centerY + 90;
        const isTheeButtons = this.config.buttons.length === 3;

        this.homeBtn.setPosition(centerX -(isTheeButtons ? 110 : 65), buttonY);
        this.restartBtn.setPosition(centerX + (isTheeButtons ? 0 : 65), buttonY);
        this.nextBtn?.setPosition(centerX + 110, buttonY);

        if (this.coinUi) {
            const panelTop = this.panel.y - this.panel.displayHeight / 2;
            const coinsY = panelTop - 50;

            this.coinUi.forEach((coin, index) => {
                coin.setPosition(
                    centerX + (index - 1) * this.coinSpacing,
                    coinsY
                )
            })
        }
    }
}

