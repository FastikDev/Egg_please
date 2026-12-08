export class RopeCable {
    constructor(scene, atlas, startX, endX, centerY, scale, planks) {
        this.scene = scene;
        this.atlas = atlas;
        this.startX = startX;
        this.endX = endX;
        this.centerY = centerY;
        this.scale = scale;
        this.planks = planks

        this.segments =[];
        this.sprites = [];
    }

    create() {
        const segmentCount = 12;
        const radius = 2 * this.scale;
        const sag = 1;
        const cableY = this.centerY - 60 * this.scale;

        const leftAnchor = this.scene.matter.add.circle(
            this.startX,
            cableY,
            radius,
            { isStatic: true, collisionFilter: { mask: 0 }}
        );

        const rightAnchor = this.scene.matter.add.circle(
            this.endX,
            cableY,
            radius,
            { isStatic: true, collisionFilter: { mask: 0 }}
        );

        const nodes = Array.from({ length: segmentCount - 1}, (_, index) => {
            const t = (index + 1) / segmentCount;
            const x = this.startX + (this.endX - this.startX) * t;
            const y = cableY + 40 * this.scale * 4 * t * (1 - t);

            return this.scene.matter.add.circle(
                x,
                y,
                radius,
                {
                    mass: 0.03,
                    frictionAir: 0.02,
                    collisionFilter: { mask: 0 }
                }
            )
        });

        this.segments = [
            leftAnchor,
            ...nodes,
            rightAnchor
        ]

        this.segments.slice(1).forEach((body, index) => {
            const previus = this.segments[index];
            const dx = body.position.x - previus.position.x;
            const dy = body.position.y - previus.position.y;
            const length = Math.hypot(dx, dy);

            this.scene.matter.add.constraint(
                previus,
                body,
                length,
                0.999,
                {
                  damping: 0.2
                }
            );
        });

        // this.segments.slice(2).forEach((body, index) => {
        //     const previus = this.segments[index];
        //     const length = (this.endX - this.startX) / segmentCount * 2;

        //     this.scene.matter.add.constraint(
        //         previus,
        //         body,
        //         length,
        //         0.9,
        //         {
        //             damping: 0.1
        //         }
        //     )
        //})

        this.planks.forEach(plank => {
            const ratio = (plank.body.position.x - this.startX) / (this.endX - this.startX);

            const segmentIndex = Math.round(ratio * segmentCount);
            const cableBody = this.segments[segmentIndex];

            const dx = cableBody.position.x - plank.body.position.x;
            const dy = cableBody.position.y - plank.body.position.y;
            const length = Math.hypot(dx, dy);

            this.scene.matter.add.constraint(
                cableBody,
                plank.body,
                length,
                0.002,
                {
                    pointA: { x: 0, y: 0},
                    pointB: { x: 0, y: -plank.displayHeight / 2 },
                    damping: 0.2
                }
            )
        })
        
        this.sprites = Array.from({ length: segmentCount }, (_, index) => {
            const sprite = this.scene.add.image(
                0,
                0,
                this.atlas,
                'roupe'
            );

            sprite.setOrigin(0.5)
            sprite.setDepth(5);

            return sprite;
        });

        return this;
    }

    update() {
        this.sprites.forEach((sprite, index) => {
            const start = this.segments[index].position;
            const end = this.segments[index + 1].position;

            const dx = end.x - start.x;
            const dy = end.y - start.y;

            const length = Math.hypot(dx, dy);
            const angle = Math.atan2(dy, dx);

            sprite.setPosition(
                (start.x + end.x) / 2,
                (start.y + end.y) / 2
            );

            sprite.setRotation(angle);
            sprite.setDisplaySize(
                length + 2,
                27 * this.scale
            )
        })
    }
}