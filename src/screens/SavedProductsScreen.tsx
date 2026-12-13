import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import ProductCard from '../components/ProductCard';
import { useSavedProducts } from '../context/SavedProductsContext';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../theme/ThemeContext';
import type { ThemeColors } from '../theme/colors';
import type {
    TabParamList,
    RootStackParamList,
} from '../navigation/types';

type Props = CompositeScreenProps<
    BottomTabScreenProps<TabParamList, 'SavedProducts'>,
    NativeStackScreenProps<RootStackParamList, 'MainTabs'>
>;

export default function SavedProductsScreen({ navigation }: Props) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    const { savedProducts, toggleSaved } = useSavedProducts();

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <View style={styles.headerRow}>
                <Text style={styles.title}>Kaydedilenler</Text>
                <ThemeToggle />
            </View>
            <Text style={styles.subtitle}>
                Beğendiğin telefonlar bir arada.
            </Text>

            {savedProducts.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons
                        name="bookmark-outline"
                        size={48}
                        color={colors.textFaint}
                    />
                    <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
                    <Text style={styles.emptyDescription}>
                        Ürün detayındaki Kaydet düğmesiyle beğendiğin
                        telefonları burada sakla.
                    </Text>
                </View>
            ) : (
                <FlatList
                    style={styles.productList}
                    contentContainerStyle={styles.listContent}
                    data={savedProducts}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => (
                        <ProductCard
                            product={item}
                            onPress={() =>
                                navigation.navigate('ProductDetail', {
                                    product: item,
                                })
                            }
                            onRemove={() => toggleSaved(item)}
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
        title: {
            flexShrink: 1,
            fontSize: 28,
            fontWeight: '700',
            color: colors.text,
        },
        subtitle: {
            marginTop: 8,
            fontSize: 16,
            color: colors.textMuted,
        },
        productList: {
            flex: 1,
            marginTop: 24,
        },
        listContent: {
            paddingBottom: 24,
        },
        emptyContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 32,
        },
        emptyTitle: {
            marginTop: 16,
            fontSize: 22,
            fontWeight: '700',
            color: colors.text,
        },
        emptyDescription: {
            marginTop: 8,
            fontSize: 15,
            lineHeight: 22,
            color: colors.textMuted,
            textAlign: 'center',
        },
    });
}
