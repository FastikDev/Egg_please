const STORAGE_KEY = 'egg-please-settings';

const DEFAULT_SETTINGS = {
    masterVolume: 1,
    musicVolume: 1,
    soundVolume: 1,
    hapticEnabled: true,
}

export const getSettings = () => {
    const saved = localStorage.getItem(STORAGE_KEY);

    try {
        return saved
          ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
          : { ...DEFAULT_SETTINGS }
    } catch {
        return { ...DEFAULT_SETTINGS }
    }
}

export const updateSettings = (patch) => {
    const settings = {
        ...getSettings(),
        ...patch
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

    return settings;
}

export const resetSettings = () => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_SETTINGS)
    );

    return { ...DEFAULT_SETTINGS };
}