import { ATLAS_KEYS } from "../../../common/assets.js";
import { Planks } from "./BridgeBuilder/Planks.js";
import { Acnchors } from "./BridgeBuilder/Anchors.js";
import { Supports } from "./BridgeBuilder/Supports.js";
import { Ropes } from "./BridgeBuilder/Ropes.js";

export class Bridge {
    constructor(scene, config) {
        this.scene = scene;
        this.config = config;
    }

    create() {
        const { x, y, scale } = this.config;
        const { planks, widths, startX, endX } = new Planks(
            this.scene,
            this.config,
            ATLAS_KEYS.BRIDGE
        ).create();

        const anchorPoints = new Acnchors(
            this.scene,
            planks,
            widths,
            startX,
            endX,
            y
        ).create();

        new Supports(
            this.scene,
            ATLAS_KEYS.BRIDGE,
            startX,
            endX,
            y,
            scale
        ).create();

        this.ropes = new Ropes(
            this.scene,
            ATLAS_KEYS.BRIDGE,
            planks,
            anchorPoints,
            y,
            scale
        ).create();

        this.planks = planks;

        return this;
    }

    update() {
        this.ropes?.update();
    }
}
