import { updateSettings } from "../../utils/gameSettings";
import { playSound } from '../../utils/soundManager.js';

const VOLUME_STATES = [
    { name: 'full', volume: 1 },
    { name: 'medium', volume: 0.5 },
    { name: 'light', volume: 0.25 },
    { name: 'off', volume: 0 }
];

export class MasterVolume {
    constructor(scene, x, y, settings, atlas, soundKey) {
        this.scene = scene;
        this.atlas = atlas;

        this.currentIndex = Math.max(
            0,
            VOLUME_STATES.findIndex(
                state => state.volume === settings.MasterVolume
            )
        )

        this.icon = scene.add.image(
            x,
            y,
            atlas,
            `icon_sound_${VOLUME_STATES[this.currentIndex].name}`
        ).setOrigin(0.5).setInteractive().setDepth(10).setScale(0.8);

        this.applyVolume(settings.masterVolume);

        this.icon.on('pointerdown', () => {
            playSound(scene, soundKey);
            this.nextState();
        })
    }

    nextState() {
        this.currentIndex = (this.currentIndex + 1) % VOLUME_STATES.length;
        const state = VOLUME_STATES[this.currentIndex];
        this.icon.setFrame(`icon_sound_${VOLUME_STATES[this.currentIndex].name}`);
        const settings = updateSettings({
            masterVolume: state.volume
        })
        this.applyVolume(settings.masterVolume);
    }

    applyVolume(volume) {
        this.scene.sound.setVolume(volume)
    }
}