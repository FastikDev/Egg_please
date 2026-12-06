import { SOUNDS_KEYS } from "../common/assets.js";

export const RESULT_CONFUG = {
    viktory: {
        panel: 'ui_viktory_panel',
        buttons: ['home', 'restart', 'next'],
        showCoins: true,
        sound: SOUNDS_KEYS.VIKTORY
        },
    lose: {
        panel: 'ui_death_panel',
        buttons: ['home', 'restart'],
        showCoins: false,
        sound: SOUNDS_KEYS.LOSE
    }
}
