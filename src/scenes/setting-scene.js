import Phaser from '../lib/phaser.js'
import { SCENE_KEYS } from '../common/scene-keys.js'
import { ATLAS_KEYS, SOUNDS_KEYS } from '../common/assets.js'
import { addButtonEffect } from '../utils/buttonAnimation.js'
import { setupAdaptiveCamera } from '../utils/adapriveCamera.js'
import { lightVibration } from '../utils/haptic.js'
import { getSettings, updateSettings, resetSettings } from '../utils/gameSettings.js'
import { playSound } from '../utils/soundManager.js'

export class SettingsScene extends Phaser.Scene {
    constructor() {
        super({
            key: SCENE_KEYS.SETTING,
            transparent: true
        })
    }

    create() {
        const setting = getSettings()

        this.isMusicOff = setting.musicVolume === 0;
        this.isSoundOff = setting.soundVolume === 0;
        this.isHapticOff = !setting.hapticEnabled;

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

        this.doneBtn.on('pointerdown', () => {
            this.closeSettings();
        })

        this.replaceBtn.on('pointerdown', () => {
            resetSettings();

            this.isMusicOff = false;
            this.isSoundOff = false;
            this.isHapticOff = false;

            this.musicTumbler.setFrame('ui_music_on');
            this.soundTumbler.setFrame('ui_sound_on');
            this.hapticTumbler.setFrame('ui_haptic_on')
            this.applyMusicVolume(1);
        })
        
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
            this[stateKey] ? inactiveFrame : activeFrame
        ).setOrigin(0.5).setInteractive();

        tumbler.on('pointerdown', () => {
            lightVibration();
            playSound(this, SOUNDS_KEYS.TOGGLE)
            this[stateKey] = !this[stateKey];

            tumbler.setFrame(
                this[stateKey] ? inactiveFrame : activeFrame
            );

            switch(type) {
            case 'music':
                const setting = updateSettings({
                    musicVolume: this.isMusicOff ? 0 : 1
                });
                this.applyMusicVolume(setting.musicVolume)
                break;
            case 'sound':
                updateSettings({
                    soundVolume: this.isSoundOff ? 0 : 1
                });
                break;
            case 'haptic':
                updateSettings({
                    hapticEnabled: !this.isHapticOff
                });
                break;
        }
        });

        return tumbler;
    }

    closeSettings() {
        const main = this.scene.get(SCENE_KEYS.MAIN_SCENE);

        main.cameras.main.filters.internal.clear();
        this.scene.stop();
        this.scene.resume(SCENE_KEYS.MAIN_SCENE)
    }

    applyMusicVolume(volume) {
        const mainScene = this.scene.get(SCENE_KEYS.MAIN_SCENE);

        if (mainScene.menuMusic) {
            mainScene.menuMusic.setVolume(0.4 * volume)
        }
    }
}