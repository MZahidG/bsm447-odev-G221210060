import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import {
    SavedProductsProvider,
    useSavedProducts,
} from './src/context/SavedProductsContext';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

// Telefonun açılış ekranı (lacivert zeminde T + TEKNOVA),
// uygulama hazır olana kadar kendiliğinden kapanmasın.
SplashScreen.preventAutoHideAsync().catch(() => { });

function AppShell() {
    const { isHydrated } = useSavedProducts();
    const { isDark, isThemeLoaded } = useTheme();
    const [navigationReady, setNavigationReady] = useState(false);

    // Kayıtlı ürünler ve tema seçimi okununca, navigasyon da hazırsa
    // uygulama kullanıma hazırdır.
    const ready = isHydrated && isThemeLoaded && navigationReady;

    const handleNavigationReady = useCallback(
        () => setNavigationReady(true),
        []
    );

    // Hazır olunca açılış ekranını kapat; ürünler ekranı görünür.
    useEffect(() => {
        if (ready) {
            SplashScreen.hide();
        }
    }, [ready]);

    return (
        <View style={styles.root}>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            <AppNavigator onReady={handleNavigationReady} />
        </View>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <SavedProductsProvider>
                    <AppShell />
                </SavedProductsProvider>
            </ThemeProvider>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
});