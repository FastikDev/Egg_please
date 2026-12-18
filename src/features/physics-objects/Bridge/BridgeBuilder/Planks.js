import { getSettings } from "../../../../utils/gameSettings";

export class Planks {
    constructor(scene, config, atlas, soundKey, offseetY) {
        this.scene = scene;
        this.config = config;
        this.atlas = atlas;
        this.soundKey = soundKey;
        this.offsetY = offseetY;
    }

    create() {
        const { x: centerX, y: centerY, scale} = this.config;

        const plankWidth = 300 * scale;
        const plankCount = 5;
        const bridgeWidth = plankWidth * plankCount;

        const startX = centerX - bridgeWidth / 2;
        const endX = centerX + bridgeWidth / 2;

        const planks = Array.from({ length: plankCount }, (_, index) => {
            const x = startX + plankWidth * index + plankWidth / 2;

            const plank = this.scene.matter.add.sprite(
                x,
                centerY + this.offsetY,
                this.atlas,
                'plank'
            );
            plank.setScale(scale);
            plank.setFriction(0.02);
            plank.setBounce(0);
            plank.setMass(0.2);
            plank.setFixedRotation(false);
            plank.setCollisionGroup(-1);

            plank.rollSound = this.scene.sound.add(this.soundKey, {
                loop: true,
                volume: 0.6 * getSettings().soundVolume
            })

            return plank;
        })

        planks.slice(1).forEach((plank, index) => {
            this.scene.matter.add.constraint(
                planks[index].body,
                plank.body,
                0,
                0.1,
                {
                    pointA: { x: plankWidth / 2, y: 0 },
                    pointB: { x: -plankWidth / 2, y: 0 },
                    damping: 0.1
                }
            );
        });

        return {
            planks,
            widths: Array(plankCount).fill(plankWidth),
            startX,
            endX
        }
    }
}