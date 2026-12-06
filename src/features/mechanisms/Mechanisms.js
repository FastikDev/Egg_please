import { Spring } from "./Spring.js";
import { handleSpringCollisions } from "../../utils/collisions.js";

export class Mechanisms {
    constructor(scene, player, hints, animations, config, tutorialState) {
        this.scene = scene;
        this.player = player;
        this.hints = hints;
        this.animations = animations;
        this.config = config
        this.tutorialState = tutorialState;
    }

    create() {
        const springConfig = this.config.find(mechanism => mechanism.key === 'spring');

        if (springConfig?.enabled) {
            this.spring = new Spring(
            this.scene,
            this.player,
            this.hints,
            this.animations,
            springConfig,
            this.tutorialState
        ).create();

        handleSpringCollisions(
            this.player,
            this.spring,
            this.hints, 
            this.tutorialState, 
            springConfig.tutorial);

        return this;
    }
        }
        
}
