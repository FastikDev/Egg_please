import { handleEnergy, damageEgg, handleDead } from "./damage.js";
import { lightVibration, successVibration } from "./haptic.js";
import { teleport } from "./teleport.js";
import { playSound } from './soundManager.js';

export const handleWallCollision = (player, stoneSound, teleportSound) => {
        player.scene.matter.world.on('collisionstart', (event) => {
            if (player.isDead) return;

            event.pairs.forEach(({ bodyA, bodyB, collision }) => {
                const isPlayer = bodyA === player.sprite.body || bodyB === player.sprite.body;
                const isWall = bodyA.label === 'wall' || bodyB.label === 'wall';

                if (!isPlayer || !isWall) return;
                playSound(player.scene, stoneSound);

                const { x, y } = collision.normal;

                if (Math.abs(y) >= Math.abs(x)) return;

                const energy = handleEnergy(player, collision.normal);

                if (energy > 10) {
                    lightVibration();
                    damageEgg(player)
                    if (player.damage >= 4 || player.isDead) return;
                    teleport(player, teleportSound);
                } 
                
                if (energy >= 250) {
                    handleDead(player);
                }
            });
        });
    }

    export const handleCoinCollision = (scene, coins, player, onCollect) => {
        const playerBody = player.sprite.body;

        scene.matter.world.on('collisionstart', (event) => {
            event.pairs.forEach(({ bodyA, bodyB}) => {
                const coin = coins.find(coin => coin.body === bodyA || coin.body === bodyB);

                if(!coin || coin.collected) return;

                const otherBody = coin.body === bodyA ? bodyB : bodyA;
                const isPlayer = otherBody === playerBody || otherBody.parent === playerBody.parent;

                if (!isPlayer) return;

                coin.collected = true;
                lightVibration();
                onCollect(coin)
            })
        })
    }

export const handleSpringCollisions = (player, spring, hints, tutorialState, tutorialConfig) => {
    player.scene.matter.world.on('collisionstart', (event) => {
        event.pairs.forEach(({ bodyA, bodyB }) => {
            const isPlayerSpring = 
            (bodyA === player.sprite.body && bodyB.label === 'spring') ||
            (bodyB === player.sprite.body && bodyA.label === 'spring')

            if(!isPlayerSpring) return;

            if (tutorialConfig.enabled && !tutorialState.isCompleted('spring')) {
                hints.startTutorial({
                    id: 'spring',
                    target: spring.mechanism,
                    highlightFrame: tutorialConfig.highlightFrame,
                    onComplete: () => {
                        tutorialState.complete('spring'),
                        spring.activate()
                    } 
                });
                return;
            }

            spring.activate();
        })
    })
}

export const handleFinish = (key, scene, player) => {
  scene.matter.world.on('collisionend', (event) => {
    event.pairs.forEach(({ bodyA, bodyB }) => {
      const isPlayer = bodyA === player.sprite.body || bodyB === player.sprite.body;
        const isFinish = bodyA.label === 'finish' || bodyB.label === 'finish';

        if (!isPlayer || !isFinish) return;

        successVibration();

        scene.matter.world.off('collisionend', handleFinish);

        scene.sound.stopAll();
        scene.cameras.main.filters.internal.addBlur(0, 2, 2, 1);

        scene.scene.launch(key, {
          type: 'viktory',  
          eggTransition: true
        })      
    })
  })
}

export const handlePlanksCollision = (scene, player, planks) => {
    const world = scene.matter.world;
    const playerBody = player.sprite.body;
    const activeContacts = new Map();

    const onCollisionStart = (event) => {
        event.pairs.forEach(({ bodyA, bodyB}) => {
            if (bodyA !== playerBody && bodyB !== playerBody) return;

            const otherBody = bodyA === playerBody ? bodyB : bodyA;
            const plank = planks.find(({ body }) => body === otherBody);

            if (!plank) return;

            const contacts = activeContacts.get(plank) ?? 0;

            activeContacts.set(plank, contacts + 1);

            if (contacts === 0) {
                plank.rollSound.play()
            }
        })
    }
    const onCollisionEnd = (event) => {
        event.pairs.forEach(({ bodyA, bodyB}) => {
             if (bodyA !== playerBody && bodyB !== playerBody) return;

            const otherBody = bodyA === playerBody ? bodyB : bodyA;
            const plank = planks.find(({ body }) => body === otherBody);
            
            if (!plank) return;

            const contacts = activeContacts.get(plank) ?? 0;
            const nextContacts = Math.max(0, contacts - 1);

            if (nextContacts === 0) {
                activeContacts.delete(plank);
                plank.rollSound.stop()
            } else {
                activeContacts.set(plank, nextContacts)
            }
        })
    }
    const cleanup = () => {
        if (world) {
          world.off('collisionstart', onCollisionStart);
          world.off('collisionend', onCollisionEnd);
        }
        planks.forEach(({ rollSound }) => {
            rollSound.stop();
            rollSound.destroy();
        })
        activeContacts.clear()
    }

    world.on('collisionstart', onCollisionStart);
    world.on('collisionend', onCollisionEnd);

    scene.events.once('shutdown', cleanup);
}


