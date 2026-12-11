import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import {
    SavedProductsProvider,
    useSavedProducts,
} from './src/context/SavedProductsContext';
import LoadingScreen from './src/brand/LoadingScreen';

// Native splash, JS tarafındaki açılış ekranı çizilene kadar açık kalır.
SplashScreen.preventAutoHideAsync().catch(() => {});

function AppShell() {
    const { isHydrated } = useSavedProducts();
    const [navigationReady, setNavigationReady] = useState(false);
    const [showLoading, setShowLoading] = useState(true);

    // Uygulama, açılış ekranının arkasında gerçekten yüklenir:
    // kayıtlı ürünler okunur ve navigasyon ağacı hazırlanır.
    const ready = isHydrated && navigationReady;

    const handleNavigationReady = useCallback(
        () => setNavigationReady(true),
        []
    );
    const hideNativeSplash = useCallback(() => SplashScreen.hide(), []);
    const handleLoadingFinish = useCallback(() => setShowLoading(false), []);

    return (
        <View style={styles.root}>
            <View
                style={styles.root}
                importantForAccessibility={
                    showLoading ? 'no-hide-descendants' : 'auto'
                }
                accessibilityElementsHidden={showLoading}
            >
                <AppNavigator onReady={handleNavigationReady} />
            </View>

            {showLoading && (
                <LoadingScreen
                    ready={ready}
                    onFirstLayout={hideNativeSplash}
                    onFinish={handleLoadingFinish}
                />
            )}
        </View>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <SavedProductsProvider>
                <AppShell />
            </SavedProductsProvider>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
});
