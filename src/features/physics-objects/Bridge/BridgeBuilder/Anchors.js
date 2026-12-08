export class Acnchors {
    constructor(scene, planks, widths, startX, endX, centerY, offseetY = 0) {
        this.scene = scene;
        this.planks = planks;
        this.widths = widths;
        this.startX = startX;
        this.endX = endX;
        this.centerY = centerY
        this.offsetY = offseetY;
    }

    create() {
        const ropeLength = Math.hypot(26, this.offsetY);

        const leftAnchorX = this.startX - ropeLength;
        const rightAnchorX = this.endX + ropeLength;

        const leftAnchor = this.scene.matter.add.rectangle(
            leftAnchorX,
            this.centerY,
            2,
            2,
            {
                isStatic: true,
                collisionFilter: { mask: 0 }
            }
        );

        const rigthAnchor = this.scene.matter.add.rectangle(
            rightAnchorX,
            this.centerY,
            2,
            2,
            {
                isStatic: true,
                collisionFilter: { mask: 0 }
            }
        ); 

        this.scene.matter.add.constraint(
            leftAnchor,
            this.planks[0].body,
            ropeLength,
            0.08,
            {
                pointA: { x: 0, y: 0 },
                pointB: { x: -this.widths[0] / 2, y: 0 },
                damping: 0.02
            }
        );

        this.scene.matter.add.constraint(
            this.planks[4].body,
            rigthAnchor,
            ropeLength,
            0.08,
            {
                pointA: { x: this.widths[4] / 2, y: 0 },
                pointB: { x: 0, y: 0 },
                damping: 0.02
            }
        );

        return {
            left: leftAnchorX,
            right: rightAnchorX
        }
    }
}