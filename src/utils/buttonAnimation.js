import { playSound } from "./soundManager";

export const addButtonEffect = (
    scene,
    button,
    {
        text = null,
        pressedFontSize =null,
        scale = 0.94,
        offsetY = 4,
        duration = 80,
        releaseDuration = 120,
        soundKey = null
    } = {}
) => {
    const originalScaleX = button.scaleX;
    const originalScaleY = button.scaleY;

    const originalFontSize = text?.style.fontSize;

    let isPressed = false;
    let originalY = button.y;

    const release = () => {
        if (!isPressed) return;

        isPressed = false;
        scene.tweens.killTweensOf(button)

        if (text) {
            text.setFontSize(originalFontSize);
        }

        scene.tweens.add({
            targets: button,
            scaleX: originalScaleX,
            scaleY: originalScaleY,
            y: originalY,
            duration: releaseDuration,
            ease: 'Back.easeOut'
        })
    }

    button.on('pointerdown', () => {
        isPressed = true;

        originalY = button.y;

        if (soundKey) {
            playSound(scene, soundKey)
        }

        scene.tweens.killTweensOf(button);

        if (text && pressedFontSize) {
            text.setFontSize(pressedFontSize)
        }

        scene.tweens.add({
            targets: button,
            scaleX: originalScaleX * scale,
            scaleY: originalScaleY * scale,
            y: originalY + offsetY,
            duration,
            ease: 'Sine.easeOut'
        })
    })
    button.on('pointerup', release);
    button.on('pointerout', release);

    return button;
}