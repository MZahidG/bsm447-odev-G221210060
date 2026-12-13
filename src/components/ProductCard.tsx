import { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import type { Product } from '../types/product';
import { calculateDiscountedPrice, formatPrice } from '../utils/pricing';
import { useTheme } from '../theme/ThemeContext';
import type { ThemeColors } from '../theme/colors';

type ProductCardProps = {
    product: Product;
    onPress: () => void;
    onRemove?: () => void;
};

export default function ProductCard({ product, onPress, onRemove }: ProductCardProps) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    return (
        <Pressable
            style={({ pressed }) => [
                styles.productCard,
                { opacity: pressed ? 0.75 : 1 },
            ]}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`${product.title} detaylarını aç`}
        >
            <Image
                source={{ uri: product.thumbnail }}
                style={styles.productImage}
                resizeMode="contain"
                accessibilityLabel={`${product.title} ürün görseli`}
            />

            <View style={styles.productInfo}>
                <View style={styles.headerRow}>
                    <Text style={styles.productBrand}>
                        {product.brand ?? 'Akıllı telefon'}
                    </Text>

                    {onRemove && (
                        <Pressable
                            onPress={onRemove}
                            hitSlop={10}
                            accessibilityRole="button"
                            accessibilityLabel={`${product.title} kaydedilenlerden çıkar`}
                        >
                            <Ionicons name="bookmark" size={22} color={colors.primary} />
                        </Pressable>
                    )}
                </View>

                <Text style={styles.productName} numberOfLines={2}>
                    {product.title}
                </Text>

                <Text style={styles.originalPrice}>
                    {formatPrice(product.price)}
                </Text>

                <Text style={styles.discountedPrice}>
                    {formatPrice(
                        calculateDiscountedPrice(
                            product.price,
                            product.discountPercentage
                        )
                    )}
                </Text>

                <View style={styles.badgeRow}>
                    {product.discountPercentage > 0 && (
                        <Text style={styles.discountBadge}>
                            %{product.discountPercentage.toLocaleString('tr-TR')} indirim
                        </Text>
                    )}

                    {product.stock < 10 && (
                        <Text style={styles.stockBadge}>
                            Son {product.stock} ürün
                        </Text>
                    )}
                </View>
            </View>
        </Pressable>
    );
}

// Stiller temanın renklerinden üretilir; tema değişince yeniden oluşturulur.
function createStyles(colors: ThemeColors) {
    return StyleSheet.create({
        productCard: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
            padding: 16,
            marginBottom: 12,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 18,
        },
        productBrand: {
            flex: 1,
            fontSize: 12,
            fontWeight: '600',
            color: colors.textMuted,
            marginBottom: 4,
        },
        headerRow: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: 8,
        },
        productName: {
            fontSize: 18,
            fontWeight: '700',
            color: colors.text,
        },
        productImage: {
            width: 100,
            height: 120,
            backgroundColor: colors.imageBackground,
            borderRadius: 12,
        },
        productInfo: {
            flex: 1,
        },
        originalPrice: {
            marginTop: 12,
            fontSize: 13,
            color: colors.textMuted,
            textDecorationLine: 'line-through',
        },
        discountedPrice: {
            marginTop: 4,
            fontSize: 22,
            fontWeight: '700',
            color: colors.primary,
        },
        badgeRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 10,
        },
        discountBadge: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
            backgroundColor: colors.discountBadgeBackground,
            color: colors.discountBadgeText,
            fontSize: 12,
            fontWeight: '600',
        },
        stockBadge: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
            backgroundColor: colors.stockBadgeBackground,
            color: colors.stockBadgeText,
            fontSize: 12,
            fontWeight: '600',
        },
    });
}
