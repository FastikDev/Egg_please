import Phaser from '../lib/phaser.js'
import { SCENE_KEYS } from '../common/scene-keys.js'
import { ATLAS_KEYS, SOUNDS_KEYS } from '../common/assets.js'
import { addButtonEffect } from '../utils/buttonAnimation.js'
import { setupAdaptiveCamera } from '../utils/adapriveCamera.js'
import { lightVibration } from '../utils/haptic.js'

export class SettingsScene extends Phaser.Scene {
    constructor() {
        super({
            key: SCENE_KEYS.SETTING,
            transparent: true
        })
    }

    create() {
        this.isMusicOff = false;
        this.isSoundOff = false;
        this.isHapticOff = false;

        const { width, height } = this.scale;
        const designHeight = 900;
        const designWidth = designHeight * (width / height);
        this.centerX = (designWidth / 2) + 50;

        setupAdaptiveCamera(this);
        this.head = this.add.image(this.centerX, 150, ATLAS_KEYS.SETTING, 'setting_head').setOrigin(0.5);
        
        this.musicTumbler = this.createTumpbler(
            'music',
            this.head.y + 175
        );
        this.soundTumbler = this.createTumpbler(
            'sound',
            this.musicTumbler.y + 130
        );
        this.hapticTumbler = this.createTumpbler(
            'haptic',
            this.soundTumbler.y + 130
        );

        this.backBtn = this.add.image(60, 20, ATLAS_KEYS.SETTING, 'ui_btn_back')
            .setOrigin(0)
            .setInteractive()

        this.backBtn.on('pointerdown', () => {
            const main = this.scene.get(SCENE_KEYS.MAIN_SCENE);
            main.cameras.main.filters.internal.clear();

            this.scene.stop();
            this.scene.resume(SCENE_KEYS.MAIN_SCENE);
        });

        this.doneBtn = this.add.image(this.centerX - 150, this.hapticTumbler.y + 150, ATLAS_KEYS.SETTING, 'ui_btn_done').setScale(0.8).setInteractive();
        this.replaceBtn = this.add.image(this.centerX + 150, this.hapticTumbler.y + 150, ATLAS_KEYS.SETTING, 'ui_btn_replace').setScale(0.8).setInteractive();

        addButtonEffect(this, this.backBtn, {
            soundKey: SOUNDS_KEYS.BUTTON
        })
        
        addButtonEffect(this, this.doneBtn, {
            soundKey: SOUNDS_KEYS.BUTTON
        })

        addButtonEffect(this, this.replaceBtn, {
            soundKey: SOUNDS_KEYS.BUTTON
        })
    }

    createTumpbler(type, y) {
        const stateKey = `is${type.charAt(0).toUpperCase()}${type.slice(1)}Off`;
        const activeFrame = `ui_${type}_on`;
        const inactiveFrame = `ui_${type}_off`;

        const tumbler = this.add.image(
            this.centerX,
            y,
            ATLAS_KEYS.SETTING,
            activeFrame
        ).setOrigin(0.5).setInteractive();

        tumbler.on('pointerdown', () => {
            lightVibration();
            this.sound.play(SOUNDS_KEYS.TOGGLE)
            this[stateKey] = !this[stateKey];

            tumbler.setFrame(
                this[stateKey] ? inactiveFrame : activeFrame
            );
        });

        return tumbler;
    }

}