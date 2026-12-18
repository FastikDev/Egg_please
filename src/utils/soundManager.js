import { getSettings } from "./gameSettings";

export const playSound = (scene, soundKey, config = {}) => {
    const { soundVolume } = getSettings();

    if (soundVolume <= 0) return;

    scene.sound.play(soundKey, {
        ...config,
        volume: (config.volume ?? 1) * soundVolume
    })
}