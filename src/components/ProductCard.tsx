import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../types/product';
import { calculateDiscountedPrice, formatPrice } from '../utils/pricing';

type ProductCardProps = {
    product: Product;
    onPress: () => void;
};

export default function ProductCard({ product, onPress, }: ProductCardProps) {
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
                <Text style={styles.productBrand}>
                    {product.brand ?? 'Akıllı telefon'}
                </Text>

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

const styles = StyleSheet.create({
    productCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        marginBottom: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E7F0',
        borderRadius: 18,
    },
    productBrand: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
        marginBottom: 4,
    },
    productName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#142033',
    }, productImage: {
        width: 100,
        height: 120,
        backgroundColor: '#F5F7FB',
        borderRadius: 12,
    },
    productInfo: {
        flex: 1,
    }, originalPrice: {
        marginTop: 12,
        fontSize: 13,
        color: '#64748B',
        textDecorationLine: 'line-through',
    },
    discountedPrice: {
        marginTop: 4,
        fontSize: 22,
        fontWeight: '700',
        color: '#2457E6',
    }, badgeRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 10,
    },
    discountBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        backgroundColor: '#E8EFFF',
        color: '#2457E6',
        fontSize: 12,
        fontWeight: '600',
    },
    stockBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        backgroundColor: '#FFF3D6',
        color: '#92400E',
        fontSize: 12,
        fontWeight: '600',
    },
});