const DESIGN_HEIGHT = 900;
const CAMERA_ZOOM = 1.02;

export const setupAdaptiveCamera = (scene) => {
    const camera = scene.cameras.main;

    const updateCamera = (gameSize = scene.scale.gameSize) => {
        const { width, height } = gameSize;

        const designWidth = DESIGN_HEIGHT * (width / height) * CAMERA_ZOOM;
        const centerX = designWidth / 2;
        const centerY = DESIGN_HEIGHT / 2;

        camera.setZoom((height / DESIGN_HEIGHT) * CAMERA_ZOOM);
        camera.centerOn(centerX, centerY);
    };
    updateCamera();

    scene.scale.on('resize', updateCamera);
    scene.events.once('shutdown', () => {
        scene.scale.off('resize', updateCamera);
    })
}