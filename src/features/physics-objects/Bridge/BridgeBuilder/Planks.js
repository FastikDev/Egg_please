export class Planks {
    constructor(scene, config, atlas) {
        this.scene = scene;
        this.config = config;
        this.atlas = atlas;
    }

    create() {
        const { x: centerX, y: centerY, scale} = this.config;

        const frames = [
            { name: 'plank_1', width: 322 },
            { name: 'plank_2', width: 299 },
            { name: 'plank_3', width: 320 },
            { name: 'plank_4', width: 301 },
            { name: 'plank_5', width: 332 }
        ];

        const widths = frames.map(({ width }) => width * scale);
        const bridgeWidth = widths.reduce((sum, width) => sum + width, 0);

        const startX = centerX - bridgeWidth / 2;
        const endX = centerX + bridgeWidth / 2;

        const planks = frames.map(({ name }, index) => {
            const previousWidth = widths.slice(0, index)
                .reduce((sum, width) => sum + width, 0);
            const x = startX + previousWidth + widths[index] / 2;

            const plank = this.scene.matter.add.sprite(
                x,
                centerY,
                this.atlas,
                name
            );
            plank.setScale(scale);
            plank.setFriction(0.02);
            plank.setBounce(0);
            plank.setMass(0.2);
            plank.setFixedRotation(false);
            plank.setCollisionGroup(-1);

            return plank;
        })

        planks.slice(1).forEach((plank, index) => {
            this.scene.matter.add.constraint(
                planks[index].body,
                plank.body,
                0,
                0.07,
                {
                    pointA: { x: widths[index] / 2, y: 0 },
                    pointB: { x: -widths[index + 1] / 2, y: 0 },
                    damping: 0.02
                }
            );
        });
        return {
            planks,
            widths,
            startX,
            endX
        }
    }
}