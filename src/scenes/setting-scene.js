import Phaser from '../lib/phaser.js'
import { SCENE_KEYS } from '../common/scene-keys.js'
import { ATLAS_KEYS, SOUNDS_KEYS } from '../common/assets.js'
import { addButtonEffect } from '../utils/buttonAnimation.js'
import { VolumeSlider } from '../features/volume/VolumeSlider.js'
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

        this.draftSetting = { ...setting };

        this.musicVolumeBeforeMute = setting.musicVolume || 1;
        this.soundVolumeBeforeMute = setting.soundVolume || 1;

        const { width, height } = this.scale;
        const designHeight = 900;
        const designWidth = designHeight * (width / height);
        this.centerX = (designWidth / 2) + 50;

        setupAdaptiveCamera(this);
        this.head = this.add.image(this.centerX, 135, ATLAS_KEYS.SETTING, 'setting_head').setOrigin(0.5);
        
        this.musicTumbler = this.createTumpbler(
            'music',
            this.head.y + 175
        );

        this.musicSlider = this.createVolumeSlider(
            'music',
            this.musicTumbler.y + 85,
            setting.musicVolume
        )

        this.soundTumbler = this.createTumpbler(
            'sound',
            this.musicTumbler.y + 170
        );

        this.soundSlider = this.createVolumeSlider(
            'sound',
            this.soundTumbler.y + 85,
            setting.soundVolume
        )

        this.hapticTumbler = this.createTumpbler(
            'haptic',
            this.soundTumbler.y + 170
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

        this.doneBtn = this.add.image(this.centerX - 150, this.hapticTumbler.y + 110, ATLAS_KEYS.SETTING, 'ui_btn_done').setScale(0.8).setInteractive();
        this.replaceBtn = this.add.image(this.centerX + 150, this.hapticTumbler.y + 110, ATLAS_KEYS.SETTING, 'ui_btn_replace').setScale(0.8).setInteractive();

        this.doneBtn.on('pointerdown', () => {
            updateSettings(this.draftSetting);
            this.applyMusicVolume(this.draftSetting.musicVolume)
            this.closeSettings();
        })

        this.replaceBtn.on('pointerdown', () => {
            resetSettings();

            const defaults = getSettings();

            this.draftSetting = { ...defaults };

            this.isMusicOff = false;
            this.isSoundOff = false;
            this.isHapticOff = false;

            this.musicVolumeBeforeMute = defaults.musicVolume || 1;
            this.soundVolumeBeforeMute = defaults.soundVolume || 1;

            this.musicTumbler.setFrame(this.isMusicOff ? 'ui_music_off' : 'ui_music_on');
            this.soundTumbler.setFrame(this.isSoundOff ? 'ui_sound_off' : 'ui_sound_on');
            this.hapticTumbler.setFrame(this.isHapticOff ? 'ui_haptic_off' : 'ui_haptic_on');

            this.musicSlider.setValue(defaults.musicVolume);
            this.soundSlider.setValue(defaults.soundVolume);

            this.applyMusicVolume(defaults.musicVolume);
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

    createVolumeSlider(type, y, initialValue) {
        return new VolumeSlider(
            this,
            this.centerX,
            y,
            340,
            initialValue,
            (value) => {
                this.draftSetting[`${type}Volume`] = value;
                const isOff = value === 0;
                const stateKey = `is${type.charAt(0).toUpperCase()}${type.slice(1)}Off`
                this[stateKey] = isOff;
                if (!isOff) {
                    this[`${type}VolumeBeforeMute`] = value;
                }

                const tumbler = this[`${type}Tumbler`];

                tumbler.setFrame(isOff ? `ui_${type}_off` : `ui_${type}_on`)
            }
        )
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

            if (type === 'haptic') {
                this.draftSetting.hapticEnabled = !this.isHapticOff;
                return;
            }

            const volumeKey = `${type}Volume`;

            const slider = this[`${type}Slider`];

            if (this[stateKey]) {
                if (this.draftSetting[volumeKey] > 0) {
                    this[`${type}VolumeBeforeMute`] = this.draftSetting[volumeKey]
                }
                this.draftSetting[volumeKey] = 0;
            } else {
                this.draftSetting[volumeKey] = this[`${type}VolumeBeforeMute`] || 1;
            }

            slider.setValue(this.draftSetting[volumeKey])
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