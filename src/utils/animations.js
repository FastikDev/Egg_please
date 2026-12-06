export const addAnimation = (scene, animationConfig) => {
    if (!animationConfig) return;

    Object.values(animationConfig).forEach((anim) => {
        if (scene.anims.exists(anim.key)) return;

        scene.anims.create({
            key: anim.key,
            frames: scene.anims.generateFrameNames(anim.atlas, {
                prefix: anim.prefix,
                start: anim.start,
                end: anim.end,
                frameRate: anim.frameRate,
                repeat: anim.repeat
            })
        })
    })
}