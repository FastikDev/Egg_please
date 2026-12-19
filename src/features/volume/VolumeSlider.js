export class VolumeSlider {
    constructor(scene, x, y, width, initialValue = 1, onChange = () => {}) {
        this.scene = scene;
        this.x = x,
        this.y = y;
        this.width = width;
        this.onChange = onChange;

        this.trackHeight = 30;
        this.knobRadius = 12;

        this.value = Phaser.Math.Clamp(initialValue, 0, 1);
        this.isDragging = false;
        this.graphics = scene.add.graphics();

        this.percentText = scene.add.text(
            x + width / 2 + 25,
            y,
            `${Math.round(this.value * 100)}%`,
            {
                fontFamily: 'Arial',
                fontSize: '32px',
                color: '#000',
                fontStyle: 'bold'
            }
        ).setOrigin(0, 0.5).setDepth(11)

        this.zone = scene.add.zone(
            x,
            y,
            width + this.knobRadius * 2,
            48
        ).setOrigin(0.5).setInteractive({ useHandCursor: true }).setDepth(10);

        this.zone.on('pointerdown', this.handlePointerDown, this);
        this.handlePointerMove = this.handlePointerMove.bind(this);
        this.handlePointerUp = this.handlePointerUp.bind(this);

        scene.input.on('pointermove', this.handlePointerMove);
        scene.input.on('pointerup', this.handlePointerUp);
        scene.input.on('pointerupoutside', this.handlePointerUp);

        scene.events.once('shutdown', this.destroy, this)

        this.draw()
    }

    draw() {
        const left = this.x - this.width / 2;
        const fillWidth = this.width * this.value;
        const knobX = left + fillWidth;
        const backgroundWidth = this.width + 20;
        const backgroundLeft = this.x - backgroundWidth / 2;
        const backgroundHeight = this.trackHeight + 10

        this.graphics.clear();

        this.graphics.fillStyle(0x79502C, 1);
        this.graphics.fillRoundedRect(
            backgroundLeft,
            this.y - backgroundHeight / 2,
            backgroundWidth,
            backgroundHeight,
            backgroundHeight / 2
        );

        if (fillWidth > 0) {
            this.graphics.fillStyle(0xFFB800, 1);
            this.graphics.fillRoundedRect(
                left,
                this.y - this.trackHeight / 2,
                fillWidth,
                this.trackHeight,
                this.trackHeight / 2
            );
        }

        this.graphics.fillStyle(0x79502C, 1)
        this.graphics.fillCircle(
            knobX,
            this.y,
            this.knobRadius + 3
        )

        this.graphics.fillStyle(0xFFB800, 1);
        this.graphics.fillCircle(
            knobX,
            this.y,
            this.knobRadius
        )

        this.percentText.setText(`${Math.round(this.value * 100)}%`)
    }

    handlePointerDown(pointer) {
        this.isDragging = true;
        this.updateValue(pointer.worldX)
    }

    handlePointerMove(pointer) {
        if (!this.isDragging || !pointer.isDown) return;
        this.updateValue(pointer.worldX);
    }

    handlePointerUp() {
        this.isDragging = false;
    }

    updateValue(pointerX) {
        const left = this.x - this.width / 2;
        const nextValue = Phaser.Math.Clamp(
            (pointerX - left) / this.width,
            0,
            1
        );

        if (nextValue === this.value) return;

        this.value = nextValue;
        this.draw();
        this.onChange(this.value);
    }

    setValue(value) {
        this.value = Phaser.Math.Clamp(value, 0, 1);
        this.draw()
    }

    destroy() {
        this.scene.input.off('pointermove', this.handlePointerMove);
        this.scene.input.off('pointerup', this.handlePointerUp);
        this.scene.input.off('pointerupoutside', this.handlePointerUp);

        this.zone.destroy()
        this.graphics.destroy()
        this.percentText.destroy()
    }
}