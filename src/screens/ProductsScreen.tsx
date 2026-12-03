import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View, } from 'react-native';
import { SafeAreaProvider, SafeAreaView, } from 'react-native-safe-area-context';
import { fetchProducts } from '../services/product';
import type { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type {
    TabParamList,
    RootStackParamList,
} from '../navigation/types';

type Props = CompositeScreenProps<
    BottomTabScreenProps<TabParamList, 'Products'>,
    NativeStackScreenProps<RootStackParamList, 'MainTabs'>
>;

export default function ProductsScreen({ navigation }: Props) {
    const [searchText, setSearchText] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadProducts() {
            setLoading(true);
            setError(null);

            try {
                const result = await fetchProducts();

                if (active) {
                    setProducts(result);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : 'Bağlantı kurulamadı. Lütfen tekrar dene.'
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadProducts();

        return () => {
            active = false;
        };
    }, [retryCount]);

    const normalizedSearch = searchText.trim().toLowerCase();

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(normalizedSearch)
    );

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <Text style={styles.title}>Teknova</Text>
            <Text style={styles.subtitle}>Yeni telefonunu keşfet.</Text>
            <TextInput
                style={styles.searchInput}
                placeholder="Telefon ara"
                placeholderTextColor="#64748B"
                value={searchText}
                onChangeText={setSearchText}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                accessibilityLabel="Telefon ara"
            />
            {loading ? (
                <View style={styles.stateContainer}>
                    <ActivityIndicator size="large" color="#2457E6" />
                    <Text style={styles.stateTitle}>Telefonlar yükleniyor…</Text>
                </View>
            ) : error ? (
                <View style={styles.stateContainer}>
                    <Text style={styles.stateTitle}>Ürünler yüklenemedi</Text>
                    <Text style={styles.stateDescription}>{error}</Text>

                    <Pressable
                        style={styles.retryButton}
                        onPress={() => setRetryCount((count) => count + 1)}
                        accessibilityRole="button"
                    >
                        <Text style={styles.retryButtonText}>Tekrar dene</Text>
                    </Pressable>
                </View>
            ) : (
                <FlatList
                    style={styles.productList}
                    contentContainerStyle={styles.listContent}
                    data={filteredProducts}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Sonuç bulunamadı.</Text>
                    }
                    keyExtractor={(item) => String(item.id)}
                    keyboardDismissMode="on-drag"
                    renderItem={({ item }) => (
                        <ProductCard
                            product={item}
                            onPress={() =>
                                navigation.navigate('ProductDetail', {
                                    product: item,
                                })
                            }
                        />
                    )}
                />
            )}
            <StatusBar style="dark" />
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    title: {
        fontSize: 36,
        fontWeight: '700',
        color: '#142033',
    },
    subtitle: {
        marginTop: 8,
        fontSize: 16,
        color: '#64748B',
    },
    searchInput: {
        marginTop: 24,
        minHeight: 52,
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E7F0',
        borderRadius: 14,
        fontSize: 16,
        color: '#142033',
    }, productList: {
        flex: 1,
        marginTop: 24,
    },
    listContent: {
        paddingBottom: 24,
    },
    emptyText: {
        paddingVertical: 40,
        textAlign: 'center',
        fontSize: 16,
        color: '#64748B',
    }, stateContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 32,
    },
    stateTitle: {
        marginTop: 16,
        fontSize: 20,
        fontWeight: '700',
        color: '#142033',
        textAlign: 'center',
    },
    stateDescription: {
        marginTop: 8,
        fontSize: 15,
        lineHeight: 22,
        color: '#64748B',
        textAlign: 'center',
    },
    retryButton: {
        marginTop: 24,
        minHeight: 48,
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
        backgroundColor: '#2457E6',
    },
    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});