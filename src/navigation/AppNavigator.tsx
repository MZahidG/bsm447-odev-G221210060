import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProductsScreen from '../screens/ProductsScreen';
import SavedProductsScreen from '../screens/SavedProductsScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';

import type { TabParamList, RootStackParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
    const insets = useSafeAreaInsets();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#2457E6',
                tabBarInactiveTintColor: '#64748B',
                tabBarHideOnKeyboard: true,
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderTopColor: '#E2E7F0',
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
    return (
        <NavigationContainer onReady={onReady}>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#F5F7FB',
                    },
                    headerTintColor: '#142033',
                    headerShadowVisible: false,
                    contentStyle: {
                        backgroundColor: '#F5F7FB',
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