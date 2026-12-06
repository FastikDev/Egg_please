import { MECHANISMS_CONFIG } from "./mechanismConfig.js"
import { PHYSICS_CONFIG } from './physicsConfig.js'

export const LEVELS_CONFIG = [
    {
        levelKey: 'level1',
        worldKey: 'world1',
        mechamisms: [
            {
                ...MECHANISMS_CONFIG.spring,
                x: 410,
                y: 500,
                scale: 0.25
            }
        ],
        physics: [
            {
                ...PHYSICS_CONFIG.bridge
            }
        ]
    }
]
