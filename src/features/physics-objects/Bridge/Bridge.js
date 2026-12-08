import { ATLAS_KEYS, SOUNDS_KEYS } from "../../../common/assets.js";
import { Planks } from "./BridgeBuilder/Planks.js";
import { Acnchors } from "./BridgeBuilder/Anchors.js";
import { Supports } from "./BridgeBuilder/Supports.js";
import { Ropes } from "./BridgeBuilder/Ropes.js";
import { RopeCable } from "./BridgeBuilder/RopeCable.js";
import { RopeHangers } from "./BridgeBuilder/RopeHangers.js";
import { handlePlanksCollision } from "../../../utils/collisions.js";

export class Bridge {
    constructor(scene, config, player) {
        this.scene = scene;
        this.config = config;
        this.player = player;
    }

    create() {
        const { x, y, scale } = this.config;
        const plankOffsetY = 50;
        const { planks, widths, startX, endX } = new Planks(
            this.scene,
            this.config,
            ATLAS_KEYS.BRIDGE,
            SOUNDS_KEYS.PLANK,
            plankOffsetY
        ).create();

        this.planks = planks

        handlePlanksCollision(this.scene, this.player, planks)

        const anchorPoints = new Acnchors(
            this.scene,
            planks,
            widths,
            startX,
            endX,
            y,
            plankOffsetY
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

        const supportOffset = 250 * scale;

        this.ropeCable = new RopeCable(
            this.scene,
            ATLAS_KEYS.BRIDGE,
            startX - supportOffset,
            endX + supportOffset,
            y,
            scale,
            planks
        ).create()

        this.ropeHangers = new RopeHangers(
            this.scene,
            ATLAS_KEYS.BRIDGE,
            this.ropeCable,
            this.planks,
            scale
        ).create()

        return this;
    }

    update() {
        this.ropes?.update();
        this.ropeCable?.update();
        this.ropeHangers?.update();
    }
}
