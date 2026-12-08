import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

export const lightVibration = async () => {
    await Haptics.impact({ style: ImpactStyle.Light })
};

export const mediumVibration = async () => {
    await Haptics.impact({ style: ImpactStyle.Medium });
}

export const heavyVibration = async () => {
    await Haptics.impact({ style: ImpactStyle.Heavy });
}

export const successVibration = async () => {
    await Haptics.notification({ type: NotificationType.Success });
}