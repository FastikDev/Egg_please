import { ASSETS_KEYS } from "../common/assets.js";

export const WORLDS_CONFIG ={
    world1: {
        background: ASSETS_KEYS.BACKGROUND,
        layers: [
            'midle_decorations',
            'small_decorations',
            'ground'
        ],
        tilesets: [
            {
                name: 'ground',
                key: ASSETS_KEYS.GROUND
            },
            {
                name: 'midle_decorations',
                key: ASSETS_KEYS.MIDLE_DECORATION
            },
            {
                name: 'small_decorations',
                key: ASSETS_KEYS.SMALL_DECORATION
            }
        ]
    }
}
