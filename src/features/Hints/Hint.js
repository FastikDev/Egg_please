import { ATLAS_KEYS } from "../../common/assets.js";
import { ANIMATIONS } from "../../config/animationConfig.js";
import { focusTutorilEffect, unFocusTutorialEffect } from "../../utils/effects.js";

export class HintManager {
    constructor(scene, config) {
        this.scene = scene;
        this.activeTutorial = null;

        this.hints = config.map(({ id, x, y, delay, manual }) => {
            const hint = scene.add.sprite(
                x,
                y,
                ATLAS_KEYS.FINGER,
                'finger_0'
            )
              .setOrigin(0)
              .setAlpha(0)
              .setDepth(5)
              .setScale(0.1)

            hint.hidden = false;
            const timer = manual
                ? null
                : scene.time.delayedCall(delay, () => this.show(id))

            return { id, hint, timer }
        
        }
      )
    }

    show(id) {
        const item = this.getHint(id);

        if(!item || !item.hint.active || item.hint.hidden) return;

        const { hint } = item;

        const animatedTap = (hint) => {
            this.scene.tweens.add({
            targets: hint,
            scale: 0.09,
            duration: 700,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
            })
        }

        this.scene.tweens.add({
            targets: hint,
            alpha: 1,
            duration: 500,
            onComplete: () => {
                hint.play(ANIMATIONS.finger.key, true);
                animatedTap(hint)
            }
        });
    }

    hide(id) {
        const item = this.getHint(id);

        if(!item) return;

        const { hint, timer } = item;

        hint.hidden = true;
        timer?.remove(false);

        this.scene.tweens.killTweensOf(hint);
        hint.stop();

        this.scene.tweens.add({
            targets: hint,
            alpha: 0,
            duration: 500,
            ease: 'Sine.easeInOut'
        });
    }

    getHint(id) {
        return this.hints.find(item => item.id === id)
    }

    startTutorial({ id, target, highlightFrame, onComplete }) {
        if (this.activeTutorial) return;

        const item = this.getHint(id);

        if (!item || item.hint.hidden) return;

        item.timer?.remove(false);

        this.scene.matter.world.pause();

        this.activeTutorial = {
            id,
            target,
            originalFrame: target.frame.name,
            onComplete,
            effect: focusTutorilEffect(this.scene, target)
        };

        target.setFrame(highlightFrame);
        this.show(id)
    }

    completeTutorial(id) {
        
        const tutorial = this.activeTutorial;

        if (!tutorial || tutorial.id !== id) return;

        tutorial.completing = true;

        this.hide(id);
        unFocusTutorialEffect(this.scene, tutorial.effect, () => {
            tutorial.target.setFrame(tutorial.originalFrame);
            this.scene.matter.world.resume();
            this.activeTutorial = null;
            tutorial.onComplete?.();
        })
    }

    isTutorialActive(id) {
        return this.activeTutorial?.id === id
    }
}
