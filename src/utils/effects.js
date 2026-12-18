import { ATLAS_KEYS, SOUNDS_KEYS } from "../common/assets";
import { playSound } from "./soundManager";

const DESIGN_HEIGHT = 900;
const getDesignSize = (scene) => {
    const { width, height } = scene.scale.gameSize;
    return {
        width: DESIGN_HEIGHT * (width / height),
        height: DESIGN_HEIGHT,
        centerX: DESIGN_HEIGHT * (width / height) / 2,
        centerY: DESIGN_HEIGHT / 2
    }
}

export const revealEggTransmition = (scene) => {
    playSound(scene, SOUNDS_KEYS.TRANSITION)
    const { width, height, centerX, centerY } = getDesignSize(scene);

    const egg = scene.make.image({
        key: ATLAS_KEYS.PLAYER,
        frame: 'egg_1',
        add: false
    })
    .setPosition(centerX, centerY)
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setScale(0.001);

    const overlay = scene.add.rectangle(
        centerX,
        centerY,
        width,
        height,
        0x000000
    ).setScrollFactor(0).setDepth(100);

    overlay.enableFilters().filters.external.addMask(
        egg,
        true,
        scene.cameras.main
    );

    const maxScale = Math.hypot(
        width / egg.width,
        height / egg.height
    ) * 1.25;

    scene.tweens.add({
    targets: egg,
    scale: maxScale,
    duration: 1400,
    ease: 'Cubic.Out',
    onComplete: () => {
        overlay.destroy();
        egg.destroy();
    }
})
}

export const focusTutorilEffect = (scene, object) => {
    const mainCamera = scene.cameras.main;
    const { width, height } = getDesignSize(scene);

    const blurCamera = scene.cameras.add(
        0,
        0,
        scene.scale.width,
        scene.scale.height
    );

    blurCamera.filters.internal.addBlur(0, 2, 2, 1);

    blurCamera
        .setScroll(mainCamera.scrollX, mainCamera.scrollY)
        .setZoom(mainCamera.zoom)
        .setRotation(mainCamera.rotation);

    const radius = 100;
    const targetScale = 1;

    const mask = scene.make.graphics({ add: false });

    mask.fillStyle(0xffffff);
    mask.fillCircle(0, 0, radius);

    const updateMaskPosition = () => {
        const bounds = object.getBounds();

        mask.setPosition(
            bounds.centerX,
            bounds.centerY
        );
    };

    updateMaskPosition();

    scene.events.on('preupdate', updateMaskPosition);

    const maxScale = Math.hypot(
        width / 2,
        height / 2
    ) / radius * 1.25;

    mask.setScale(maxScale);

    const maskFilter = blurCamera.filters.external.addMask(
        mask,
        true,
        blurCamera
    );

    scene.tweens.add({
        targets: mask,
        scale: targetScale,
        duration: 800,
        ease: 'Cubic.In'
    });

    return {
        mainCamera,
        blurCamera,
        mask,
        maskFilter,
        maxScale,
        updateMaskPosition
    };
};

export const unFocusTutorialEffect = (scene, effect, onComplete) => {

    scene.tweens.add({
        targets: effect.mask,
        scale: effect.maxScale,
        duration: 800,
        ease: 'Cubic.Out',

        onComplete: () => {
            scene.events.off(
                'preupdate',
                effect.updateMaskPosition
            );

            effect.mask.destroy();
            scene.cameras.remove(effect.blurCamera);

            onComplete?.();
        }
    });
};

