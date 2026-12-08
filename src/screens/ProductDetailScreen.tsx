import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useSavedProducts } from '../context/SavedProductsContext';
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
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const { isSaved, toggleSaved } = useSavedProducts();
    const saved = isSaved(product.id);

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
                    source={{
                        uri: product.images[selectedImageIndex] ?? product.thumbnail,
                    }}
                    style={styles.image}
                    resizeMode="contain"
                    accessibilityLabel={`${product.title} ürün görseli`}
                />

                {product.images.length > 1 && (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.thumbnailRow}
                    >
                        {product.images.map((uri, index) => (
                            <Pressable
                                key={`${uri}-${index}`}
                                onPress={() => setSelectedImageIndex(index)}
                                style={[
                                    styles.thumbnailButton,
                                    selectedImageIndex === index && styles.selectedThumbnail,
                                ]}
                                accessibilityRole="button"
                                accessibilityLabel={`${index + 1}. ürün görselini göster`}
                                accessibilityState={{
                                    selected: selectedImageIndex === index,
                                }}
                            >
                                <Image
                                    source={{ uri }}
                                    style={styles.thumbnailImage}
                                    resizeMode="contain"
                                />
                            </Pressable>
                        ))}
                    </ScrollView>
                )}
                <Text style={styles.brand}>
                    {product.brand ?? 'Marka bilgisi yok'}
                </Text>
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.summary}>
                    Puan: {product.rating.toFixed(1)} / 5 · Stok: {product.stock} adet
                </Text>

                <Text style={styles.originalPrice}>
                    {formatPrice(product.price)}
                </Text>
                <Text style={styles.discountedPrice}>
                    {formatPrice(discountedPrice)}
                </Text>
                <Text style={styles.summary}>
                    %{product.discountPercentage.toFixed(0)} indirim uygulandı
                </Text>

                {product.stock < 10 && (
                    <Text style={styles.stockWarning}>
                        Son {product.stock} ürün
                    </Text>
                )}
                <Pressable
                    onPress={() => toggleSaved(product)}
                    style={[styles.saveButton, saved && styles.savedButton]}
                    accessibilityRole="button"
                    accessibilityLabel={saved ? 'Kayıtlardan çıkar' : 'Ürünü kaydet'}
                    accessibilityState={{ selected: saved }}
                >
                    <Ionicons
                        name={saved ? 'bookmark' : 'bookmark-outline'}
                        size={20}
                        color={saved ? '#FFFFFF' : '#2457E6'}
                    />
                    <Text style={[styles.saveButtonText, saved && styles.savedButtonText]}>
                        {saved ? 'Kaydedildi' : 'Kaydet'}
                    </Text>
                </Pressable>

                <Text style={styles.sectionTitle}>Açıklama</Text>
                <Text style={styles.description}>{product.description}</Text>


                <Text style={styles.sectionTitle}>Yorumlar</Text>
                {(product.reviews ?? []).length === 0 ? (
                    <Text style={styles.description}>
                        Bu ürün için henüz yorum yok.
                    </Text>
                ) : (
                    (product.reviews ?? []).map((review, index) => (
                        <View
                            key={`${review.reviewerName}-${index}`}
                            style={styles.reviewCard}
                        >
                            <Text style={styles.reviewerName}>
                                {review.reviewerName}
                            </Text>
                            <Text style={styles.reviewRating}>
                                {'★'.repeat(review.rating)}
                                {'☆'.repeat(5 - review.rating)}
                            </Text>
                            <Text style={styles.reviewComment}>
                                {review.comment}
                            </Text>
                            <Text style={styles.reviewDate}>
                                {new Date(review.date).toLocaleDateString('tr-TR')}
                            </Text>
                        </View>
                    ))
                )}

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
    thumbnailRow: {
        gap: 10,
        paddingBottom: 20,
    },
    thumbnailButton: {
        width: 64,
        height: 72,
        padding: 4,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E2E7F0',
        backgroundColor: '#FFFFFF',
    },
    selectedThumbnail: {
        borderColor: '#2457E6',
    },
    thumbnailImage: {
        width: '100%',
        height: '100%',
    }, saveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 20,
        paddingVertical: 14,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#2457E6',
        backgroundColor: '#FFFFFF',
    },
    savedButton: {
        backgroundColor: '#2457E6',
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2457E6',
    },
    savedButtonText: {
        color: '#FFFFFF',
    },
    reviewCard: {
        marginTop: 12,
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E7F0',
        borderRadius: 14,
    },
    reviewerName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#142033',
    },
    reviewRating: {
        marginTop: 4,
        fontSize: 14,
        color: '#F59E0B',
    },
    reviewComment: {
        marginTop: 8,
        fontSize: 15,
        lineHeight: 22,
        color: '#475569',
    },
    reviewDate: {
        marginTop: 8,
        fontSize: 12,
        color: '#94A3B8',
    },
});