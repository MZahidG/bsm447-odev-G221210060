import { useMemo, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useSavedProducts } from '../context/SavedProductsContext';
import ReviewsSection from '../components/ReviewsSection';
import { useTheme } from '../theme/ThemeContext';
import type { ThemeColors } from '../theme/colors';
import {
    calculateDiscountedPrice,
    formatPrice,
} from '../utils/pricing';


type Props = NativeStackScreenProps<
    RootStackParamList,
    'ProductDetail'
>;

export default function ProductDetailScreen({ route }: Props) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    const { product } = route.params;
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const { isSaved, toggleSaved } = useSavedProducts();
    const saved = isSaved(product.id);

    // Yorumlara kaydırabilmek için ScrollView'a ve yorum bölümünün konumuna
    // erişiriz.
    const scrollRef = useRef<ScrollViewInstance>(null);
    const reviewsY = useRef(0);

    const discountedPrice = calculateDiscountedPrice(
        product.price,
        product.discountPercentage
    );

    return (
        <SafeAreaView
            style={styles.container}
            edges={['bottom', 'left', 'right']}
        >
            <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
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
                    Puan: {product.rating.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} / 5 · Stok: {product.stock} adet
                </Text>

                <Text style={styles.originalPrice}>
                    {formatPrice(product.price)}
                </Text>
                <Text style={styles.discountedPrice}>
                    {formatPrice(discountedPrice)}
                </Text>
                <Text style={styles.summary}>
                    %{product.discountPercentage.toLocaleString('tr-TR')} indirim uygulandı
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
                        color={saved ? colors.onPrimary : colors.primary}
                    />
                    <Text style={[styles.saveButtonText, saved && styles.savedButtonText]}>
                        {saved ? 'Kaydedildi' : 'Kaydet'}
                    </Text>
                </Pressable>

                <Text style={styles.sectionTitle}>Açıklama</Text>
                <Text style={styles.description}>{product.description}</Text>


                <Text style={styles.sectionTitle}>Değerlendirmeler</Text>
                <View
                    onLayout={(event) => {
                        reviewsY.current = event.nativeEvent.layout.y;
                    }}
                >
                    <ReviewsSection
                        reviews={product.reviews ?? []}
                        onScrollTo={(y) =>
                            scrollRef.current?.scrollTo({
                                y: reviewsY.current + y - 12,
                                animated: true,
                            })
                        }
                    />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

// Stiller temanın renklerinden üretilir; tema değişince yeniden oluşturulur.
function createStyles(colors: ThemeColors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },
        content: {
            padding: 24,
            paddingBottom: 32,
        },
        image: {
            width: '100%',
            height: 280,
            backgroundColor: colors.surface,
            borderRadius: 20,
            marginBottom: 24,
        },
        brand: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.textMuted,
        },
        title: {
            marginTop: 6,
            fontSize: 26,
            fontWeight: '700',
            color: colors.text,
        },
        summary: {
            marginTop: 12,
            fontSize: 14,
            color: colors.textMuted,
        },
        originalPrice: {
            marginTop: 24,
            fontSize: 15,
            color: colors.textMuted,
            textDecorationLine: 'line-through',
        },
        discountedPrice: {
            marginTop: 4,
            fontSize: 30,
            fontWeight: '700',
            color: colors.primary,
        },
        stockWarning: {
            alignSelf: 'flex-start',
            marginTop: 12,
            paddingHorizontal: 10,
            paddingVertical: 6,
            borderRadius: 8,
            backgroundColor: colors.stockBadgeBackground,
            color: colors.stockBadgeText,
            fontSize: 13,
            fontWeight: '600',
        },
        sectionTitle: {
            marginTop: 28,
            fontSize: 20,
            fontWeight: '700',
            color: colors.text,
        },
        description: {
            marginTop: 10,
            fontSize: 16,
            lineHeight: 25,
            color: colors.textSecondary,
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
            borderColor: colors.border,
            backgroundColor: colors.surface,
        },
        selectedThumbnail: {
            borderColor: colors.primary,
        },
        thumbnailImage: {
            width: '100%',
            height: '100%',
        },
        saveButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginTop: 20,
            paddingVertical: 14,
            borderRadius: 14,
            borderWidth: 1.5,
            borderColor: colors.primary,
            backgroundColor: colors.surface,
        },
        savedButton: {
            backgroundColor: colors.primary,
        },
        saveButtonText: {
            fontSize: 16,
            fontWeight: '700',
            color: colors.primary,
        },
        savedButtonText: {
            color: colors.onPrimary,
        },
    });
}
