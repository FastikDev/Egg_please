import { ATLAS_KEYS } from "../common/assets.js"

export const ANIMATIONS = {
    death: {
        key: 'egg_dead',
        atlas: ATLAS_KEYS.PLAYER,
        prefix: 'egg_',
        start: 4,
        end: 7,
        frameRate: 10,
        repeat: 0
    },
    heart: {
        key: 'heart_break',
        atlas: ATLAS_KEYS.HEART,
        prefix: 'heart_',
        start: 1,
        end: 7,
        frameRate: 10,
        repeat: 0
    },
    coin: {
        key: 'coin_rotate',
        atlas: ATLAS_KEYS.COIN,
        prefix: 'coin_',
        start: 1,
        end: 18,
        frameRate: 10,
        repeat: 0
    },
    finger: {
        key: 'finger-tap',
        atlas: ATLAS_KEYS.FINGER,
        prefix: 'finger_',
        start: 0,
        end: 1,
        frameRate: 2,
        repeat: -1
    },
    spring: {
        key: 'spring_compress',
        atlas: ATLAS_KEYS.SPRING,
        prefix: 'spring_',
        start: 2,
        end: 4,
        frameRate: 12,
        repeat: 0
    },
    spring_res: {
        key: 'spring_release',
        atlas: ATLAS_KEYS.SPRING,
        prefix: 'spring_',
        start: 5,
        end: 9,
        frameRate: 12,
        repeat: 0
    },
    speed_dust: {
        key: 'speed_dust',
        atlas: ATLAS_KEYS.DUST,
        prefix: 'dust_',
        start: 1,
        end: 7,
        frameRate: 10,
        repeat: -1
    },
    lend_dust: {
        key: 'lending_dust',
        atlas: ATLAS_KEYS.DUST,
        prefix: 'dust_',
        start: 8,
        end: 15,
        frameRate: 10,
        repeat: 0
    }
}
