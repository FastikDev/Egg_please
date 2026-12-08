export class RopeHangers {
    constructor(scene, atlas, ropeCable, planks, scale) {
        this.scene = scene;
        this.atlas = atlas;
        this.ropeCable = ropeCable;
        this.planks = planks;
        this.scale = scale;

        this.hangers = [];
    }
    create() {
        this.hangers = this.planks.map(plank => {
            const ratio = (plank.body.position.x - this.ropeCable.startX) /
                (this.ropeCable.endX - this.ropeCable.startX)
            
                const segmentIndex = Math.round(
                    ratio * (this.ropeCable.segments.length - 1)
                );

            const cableBody = this.ropeCable.segments[segmentIndex];

            const sprite = this.scene.add.image(
                0, 0, this.atlas, 'roupe'
            );

            sprite.setOrigin(0.5);
            sprite.setDepth(5);

            return {
                plank,
                cableBody,
                sprite
            }
        });
        return this;
    }

    update() {
        this.hangers.forEach(({ plank, cableBody, sprite }) => {
            const top = cableBody.position;
            const angle = plank.body.angle
            const halfHeight = plank.displayHeight / 2;
            const bottom = {
                x: plank.body.position.x + Math.sin(angle) * halfHeight,
                y: plank.body.position.y - Math.cos(angle) * halfHeight
            };

            const dx = bottom.x - top.x;
            const dy = bottom.y - top.y;

            const length = Math.hypot(dx, dy);

            sprite.setPosition(
                (top.x + bottom.x) / 2,
                (top.y + bottom.y) / 2
            );

            sprite.setRotation(Math.atan2(dy, dx));
            sprite.setDisplaySize(
                length,
                12 * this.scale
            )
        })
    }
}