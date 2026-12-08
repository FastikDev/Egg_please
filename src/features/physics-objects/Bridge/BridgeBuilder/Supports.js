export class Supports {
    constructor(scene, atlas, startX, endX, centerY, scale) {
        this.scene = scene;
        this.atlas = atlas;
        this.startX = startX;
        this.endX = endX;
        this.centerY = centerY;
        this.scale = scale;
    }

    create() {
        const supportOffset = 500 * this.scale / 2;

        this.scene.add.image(
            this.startX - supportOffset,
            this.centerY + 10,
            this.atlas,
            'anchorLeft',
        ).setScale(this.scale).setDepth(4);

        this.scene.add.image(
            this.endX + supportOffset,
            this.centerY + 10,
            this.atlas,
            'anchorRight',
        ).setScale(this.scale).setDepth(4)
    }
}