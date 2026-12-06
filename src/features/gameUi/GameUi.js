import { ATLAS_KEYS, SOUNDS_KEYS } from "../../common/assets.js";
import { ANIMATIONS } from "../../config/animationConfig.js";
import Heart from "./Heart.js";
import { PauseBtn } from "./PauseBtn.js";
import { createCoinUi } from "./coinUi.js";

export class GameUi {
    constructor(scene) {
        this.scene = scene;
    }

    create() {
        this.pause = new PauseBtn(this.scene, ATLAS_KEYS.MENU, SOUNDS_KEYS.BUTTON).create()
        this.hearts = new Heart(this.scene, ANIMATIONS.heart, ATLAS_KEYS.HEART, SOUNDS_KEYS.HEART).create()
        this.coins = createCoinUi(this.scene, {
            spacing: 40,
            y: 25,
            scale: 0.3
        })
        
        return this;
    }
}
