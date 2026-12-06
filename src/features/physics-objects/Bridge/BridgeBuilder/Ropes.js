export class Ropes {
    constructor(scene, atlas, planks, anchorPoints, centerY, scale) {
        this.scene = scene;
        this.atlas = atlas;
        this.planks = planks;
        this.anchorPoints = anchorPoints;
        this.centerY = centerY;
        this.scale = scale;
    }

    create() {
        this.ropes = [
            this.scene.add.image(0, 0, this.atlas, 'roupe').setOrigin(0.5),
            this.scene.add.image(0, 0, this.atlas, 'roupe').setOrigin(0.5)
        ];

        this.ropes.forEach(rope => {
            rope.setScale(this.scale);
            rope.setDepth(1);
        })

        return this;
    }

    getWorldPoint(body, localX, localY) {
        const cos = Math.cos(body.angle);
        const sin = Math.sin(body.angle);

        return {
            x: body.position.x + localX * cos - localY * sin,
            y: body.position.y + localX * sin + localY * cos
        }
    }

    updateRope(rope, start, end, flip = false) {
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const length = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        rope.setPosition(
            (start.x + end.x) / 2,
            (start.y + end.y) / 2
        );

        rope.setRotation(angle + (flip ? Math.PI : 0));
        rope.setDisplaySize(length, 27 * this.scale)
    }

    update() {
        if (!this.planks?.length) return;

        const firstPlank = this.planks[0];
        const lastPlank = this.planks[4];

        const leftPoint = this.getWorldPoint(
            firstPlank.body,
            -firstPlank.displayWidth / 2,
            0
        );

        const rightoint = this.getWorldPoint(
            lastPlank.body,
            lastPlank.displayWidth / 2,
            0
        );

        this.updateRope(
            this.ropes[0],
            { x: this.anchorPoints.left, y: this.centerY + 10 },
            leftPoint
        );

        this.updateRope(
            this.ropes[1],
            { x: this.anchorPoints.right, y: this.centerY + 10 },
            rightoint,
            true
        )
    }
}