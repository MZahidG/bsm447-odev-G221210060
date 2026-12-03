import { Image, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import {
    calculateDiscountedPrice,
    formatPrice,
} from '../utils/pricing';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'ProductDetail'
>;

export default function ProductDetailScreen({ route }: Props) {
    const { product } = route.params;

    const discountedPrice = calculateDiscountedPrice(
        product.price,
        product.discountPercentage
    );

    return (
        <SafeAreaView
            style={styles.container}
            edges={['bottom', 'left', 'right']}
        >
            <ScrollView contentContainerStyle={styles.content}>
                <Image
                    source={{ uri: product.images[0] ?? product.thumbnail }}
                    style={styles.image}
                    resizeMode="contain"
                    accessibilityLabel={`${product.title} ürün görseli`}
                />

                <Text style={styles.brand}>
                    {product.brand ?? 'Akıllı telefon'}
                </Text>

                <Text style={styles.title}>{product.title}</Text>

                <Text style={styles.summary}>
                    Puan: {product.rating.toLocaleString('tr-TR')} / 5
                    {' · '}Stok: {product.stock}
                </Text>

                <Text style={styles.originalPrice}>
                    {formatPrice(product.price)}
                </Text>

                <Text style={styles.discountedPrice}>
                    {formatPrice(discountedPrice)}
                </Text>

                {product.stock < 10 && (
                    <Text style={styles.stockWarning}>
                        Son {product.stock} ürün
                    </Text>
                )}

                <Text style={styles.sectionTitle}>Ürün hakkında</Text>
                <Text style={styles.description}>{product.description}</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },
    content: {
        padding: 24,
        paddingBottom: 32,
    },
    image: {
        width: '100%',
        height: 280,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        marginBottom: 24,
    },
    brand: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
    },
    title: {
        marginTop: 6,
        fontSize: 26,
        fontWeight: '700',
        color: '#142033',
    },
    summary: {
        marginTop: 12,
        fontSize: 14,
        color: '#64748B',
    },
    originalPrice: {
        marginTop: 24,
        fontSize: 15,
        color: '#64748B',
        textDecorationLine: 'line-through',
    },
    discountedPrice: {
        marginTop: 4,
        fontSize: 30,
        fontWeight: '700',
        color: '#2457E6',
    },
    stockWarning: {
        alignSelf: 'flex-start',
        marginTop: 12,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: '#FFF3D6',
        color: '#92400E',
        fontSize: 13,
        fontWeight: '600',
    },
    sectionTitle: {
        marginTop: 28,
        fontSize: 20,
        fontWeight: '700',
        color: '#142033',
    },
    description: {
        marginTop: 10,
        fontSize: 16,
        lineHeight: 25,
        color: '#475569',
    },
});