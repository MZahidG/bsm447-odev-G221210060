import {
    DarkTheme,
    DefaultTheme,
    NavigationContainer,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProductsScreen from '../screens/ProductsScreen';
import SavedProductsScreen from '../screens/SavedProductsScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';

import type { TabParamList, RootStackParamList } from './types';
import { useTheme } from '../theme/ThemeContext';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarHideOnKeyboard: true,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopWidth: 1,
                    borderTopColor: colors.border,
                    height: 60 + insets.bottom,
                    paddingTop: 4,
                    paddingBottom: insets.bottom + 4,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Products"
                component={ProductsScreen}
                options={{
                    title: 'Ürünler',
                    tabBarIcon: ({ focused, color, size }) => (
                        <Ionicons
                            name={
                                focused
                                    ? 'phone-portrait'
                                    : 'phone-portrait-outline'
                            }
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="SavedProducts"
                component={SavedProductsScreen}
                options={{
                    title: 'Kaydedilenler',
                    tabBarIcon: ({ focused, color, size }) => (
                        <Ionicons
                            name={focused ? 'bookmark' : 'bookmark-outline'}
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

type AppNavigatorProps = {
    /** Navigasyon ağacı ilk kez hazır olduğunda çağrılır. */
    onReady?: () => void;
};

export default function AppNavigator({ onReady }: AppNavigatorProps) {
    const { isDark, colors } = useTheme();

    // React Navigation'ın kendi teması da uygulama renklerine uyar;
    // böylece ekran geçişlerinde arkada beyaz/siyah boşluk görünmez.
    const baseTheme = isDark ? DarkTheme : DefaultTheme;
    const navigationTheme = {
        ...baseTheme,
        colors: {
            ...baseTheme.colors,
            primary: colors.primary,
            background: colors.background,
            card: colors.surface,
            text: colors.text,
            border: colors.border,
        },
    };

    return (
        <NavigationContainer onReady={onReady} theme={navigationTheme}>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.background,
                    },
                    headerTintColor: colors.text,
                    headerShadowVisible: false,
                    contentStyle: {
                        backgroundColor: colors.background,
                    },
                }}
            >
                <Stack.Screen
                    name="MainTabs"
                    component={MainTabs}
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="ProductDetail"
                    component={ProductDetailScreen}
                    options={({ route }) => ({
                        title: route.params.product.title,
                    })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}