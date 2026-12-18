import Phaser from '../../lib/phaser.js'
import { ATLAS_KEYS, SOUNDS_KEYS } from '../../common/assets.js';
import { mediumVibration } from '../../utils/haptic.js';
import { playSound } from '../../utils/soundManager.js';

export class Spring {
    constructor(scene, player, hints, animations, config, tutorialState) {
        this.scene = scene;
        this.player = player;
        this.hints = hints;
        this.animations = animations;
        this.config = config;
        this.tutorialState = tutorialState;

        this.springActive = false;
    }

    create() {
        this.mechanism = this.scene.add.sprite(
            this.config.x,
            this.config.y,
            ATLAS_KEYS.SPRING,
            'spring_1'
        ).setScale(this.config.scale).setInteractive();

        this.body = this.scene.matter.add.rectangle(
            this.mechanism.x,
            this.mechanism.y - this.mechanism.displayWidth / 2 + 5,
            this.mechanism.displayWidth - 10,
            20,
            {
                isStatic: true,
                label: 'spring'
            }
        );
        if (this.tutorialState.isCompleted('spring')) {
            this.scene.matter.world.remove(this.body);
        }  

        this.mechanism.on('pointerdown', (pointer) => {
            pointer.event.stopPropagation();

            if (!this.tutorialState.isCompleted('spring')) {
                if (this.hints.isTutorialActive('spring')) {
                    this.hints.completeTutorial('spring');
                }
                
                return;
            }

            this.hints.hide('spring');

            if(this.mechanism.frame.name === 'spring_1') {
                playSound(this.scene, SOUNDS_KEYS.ACTIVATED)
            }

            this.scene.matter.world.add(this.body);
            this.mechanism.setFrame('spring_2');

            this.scene.time.delayedCall(3000, () => {
                playSound(this.scene, SOUNDS_KEYS.DEACTIVATED);
                this.scene.matter.world.remove(this.body);
                this.mechanism.setFrame('spring_1');
            });
        });

        return this;
    }

    activate() {
        if (this.springActive) return;

        this.springActive = true;
        mediumVibration();
        this.mechanism.play(this.animations.spring.key, true);
        playSound(this.scene, SOUNDS_KEYS.SPRING);

        this.mechanism.once(
            Phaser.Animations.Events.ANIMATION_COMPLETE,
            () => {
                this.player.sprite.setVelocityY(-16);
                this.mechanism.play(this.animations.spring_res.key, true);

                this.mechanism.once(
                    Phaser.Animations.Events.ANIMATION_COMPLETE,
                    () => {
                        this.mechanism.setFrame('spring_2');
                        this.springActive = false;
                    }
                )
            }
        )
    }
}
