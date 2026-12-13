import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchProducts } from '../services/product';
import type { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import ThemeToggle from '../components/ThemeToggle';
import { TeknovaMark } from '../brand/TeknovaMark';
import { useTheme } from '../theme/ThemeContext';
import type { ThemeColors } from '../theme/colors';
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
    const { colors, isDark } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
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
            <View style={styles.headerRow}>
                {/* Marka: solda T sembolü, sağında ince başlık ve hemen
                    altında kısa açıklama */}
                <View style={styles.brandRow}>
                    <TeknovaMark size={46} tone={isDark ? 'dark' : 'light'} />
                    <View style={styles.titleBlock}>
                        <Text style={styles.title}>Teknova</Text>
                        <Text style={styles.subtitle}>Yeni telefonunu keşfet</Text>
                    </View>
                </View>
                <ThemeToggle />
            </View>
            <TextInput
                style={styles.searchInput}
                placeholder="Telefon ara"
                placeholderTextColor={colors.textMuted}
                keyboardAppearance={isDark ? 'dark' : 'light'}
                value={searchText}
                onChangeText={setSearchText}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                accessibilityLabel="Telefon ara"
            />
            {loading ? (
                <View style={styles.stateContainer}>
                    <ActivityIndicator size="large" color={colors.primary} />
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
        </SafeAreaView>
    );
}
// Stiller temanın renklerinden üretilir; tema değişince yeniden oluşturulur.
function createStyles(colors: ThemeColors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
            paddingHorizontal: 24,
            paddingTop: 16,
        },
        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
        },
        brandRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },
        title: {
            fontSize: 28,
            fontWeight: '500',
            letterSpacing: 0.3,
            color: colors.text,
        },
        titleBlock: {
            marginTop: 6,
        },
        subtitle: {
            marginTop: 1,
            fontSize: 13,
            color: colors.textMuted,
        },
        searchInput: {
            marginTop: 24,
            minHeight: 52,
            paddingHorizontal: 16,
            paddingVertical: 12,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 14,
            fontSize: 16,
            color: colors.text,
        },
        productList: {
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
            color: colors.textMuted,
        },
        stateContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 32,
        },
        stateTitle: {
            marginTop: 16,
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
            textAlign: 'center',
        },
        stateDescription: {
            marginTop: 8,
            fontSize: 15,
            lineHeight: 22,
            color: colors.textMuted,
            textAlign: 'center',
        },
        retryButton: {
            marginTop: 24,
            minHeight: 48,
            paddingHorizontal: 24,
            paddingVertical: 14,
            borderRadius: 12,
            backgroundColor: colors.primary,
        },
        retryButtonText: {
            color: colors.onPrimary,
            fontSize: 16,
            fontWeight: '600',
        },
    });
}
