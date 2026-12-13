import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';
import { darkColors, lightColors, type ThemeColors } from './colors';

const STORAGE_KEY = 'teknova:theme';

export type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
    mode: ThemeMode;
    isDark: boolean;
    colors: ThemeColors;
    toggleTheme: () => void;
    /** Kayıtlı tema seçimini okuma denemesi bitti mi. */
    isThemeLoaded: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    // Varsayılan tema koyu; kullanıcı değiştirirse seçimi saklanır.
    const [mode, setMode] = useState<ThemeMode>('dark');
    const [isThemeLoaded, setIsThemeLoaded] = useState(false);

    // Uygulama açılınca kayıtlı temayı bir kez oku.
    useEffect(() => {
        AsyncStorage.getItem(STORAGE_KEY)
            .then((storedMode) => {
                if (storedMode === 'light' || storedMode === 'dark') {
                    setMode(storedMode);
                }
            })
            .catch((error) => console.warn('Tema okunamadı.', error))
            .finally(() => setIsThemeLoaded(true));
    }, []);

    function toggleTheme() {
        const nextMode: ThemeMode = mode === 'dark' ? 'light' : 'dark';

        setMode(nextMode);
        AsyncStorage.setItem(STORAGE_KEY, nextMode).catch((error) =>
            console.warn('Tema kaydedilemedi.', error)
        );
    }

    const isDark = mode === 'dark';

    return (
        <ThemeContext.Provider
            value={{
                mode,
                isDark,
                colors: isDark ? darkColors : lightColors,
                toggleTheme,
                isThemeLoaded,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme, ThemeProvider içinde kullanılmalı.');
    }

    return context;
}
