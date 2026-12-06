import { handleEnergy, damageEgg, handleDead } from "./damage.js";
import { teleport } from "./teleport.js";

export const handleWallCollision = (player) => {
        player.scene.matter.world.on('collisionstart', (event) => {
            if (player.isDead) return;

            event.pairs.forEach(({ bodyA, bodyB, collision }) => {
                const isPlayer = bodyA === player.sprite.body || bodyB === player.sprite.body;
                const isWall = bodyA.label === 'wall' || bodyB.label === 'wall';

                if (!isPlayer || !isWall) return;

                const { x, y } = collision.normal;

                if (Math.abs(y) >= Math.abs(x)) return;

                const energy = handleEnergy(player, collision.normal);

                if (energy > 10) {
                    damageEgg(player)
                    if (!player.isDead) {
                        teleport(player);
                    }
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

        scene.cameras.main.filters.internal.addBlur(0, 2, 2, 1);

        scene.scene.launch(key, {
          type: 'viktory',  
          eggTransition: true
        })      
    })
  })
}
