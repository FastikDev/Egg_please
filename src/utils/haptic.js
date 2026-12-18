import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { getSettings } from './gameSettings';

export const lightVibration = async () => {
    if (!getSettings().hapticEnabled) return;
    await Haptics.impact({ style: ImpactStyle.Light })
};

export const mediumVibration = async () => {
     if (!getSettings().hapticEnabled) return;
    await Haptics.impact({ style: ImpactStyle.Medium });
}

export const heavyVibration = async () => {
     if (!getSettings().hapticEnabled) return;
    await Haptics.impact({ style: ImpactStyle.Heavy });
}

export const successVibration = async () => {
     if (!getSettings().hapticEnabled) return;
    await Haptics.notification({ type: NotificationType.Success });
}