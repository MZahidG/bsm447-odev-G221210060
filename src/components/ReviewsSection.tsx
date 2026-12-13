import { useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import type { Review } from '../types/product';
import { useTheme } from '../theme/ThemeContext';
import type { ThemeColors } from '../theme/colors';

type ReviewsSectionProps = {
    reviews: Review[];
    /** Yorum listesine kaydırmak için: bölümün başından itibaren y konumu. */
    onScrollTo?: (y: number) => void;
};

// "Jace Smith" → "J*** S***": alışveriş uygulamalarındaki gibi ad gizlenir.
function maskName(name: string) {
    return name
        .split(' ')
        .filter((part) => part.length > 0)
        .map((part) => `${part[0]}***`)
        .join(' ');
}

// "Jace Smith" → "JS": avatar dairesindeki baş harfler.
function getInitials(name: string) {
    return name
        .split(' ')
        .filter((part) => part.length > 0)
        .map((part) => part[0].toUpperCase())
        .slice(0, 2)
        .join('');
}

function renderStars(rating: number) {
    const rounded = Math.round(rating);
    return '★'.repeat(rounded) + '☆'.repeat(5 - rounded);
}

export default function ReviewsSection({ reviews, onScrollTo }: ReviewsSectionProps) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    // null: tüm yorumlar sırasıyla; 1–5: o yıldızdaki yorumlar en üstte.
    const [starFilter, setStarFilter] = useState<number | null>(null);
    // Çip satırının bölüm içindeki y konumu (kaydırma hedefi).
    const chipRowY = useRef(0);
    // "Faydalı" butonuna basılan yorumların sırası.
    const [helpful, setHelpful] = useState<number[]>([]);

    if (reviews.length === 0) {
        return (
            <Text style={styles.emptyText}>
                Bu ürün için henüz değerlendirme yok.
            </Text>
        );
    }

    const average =
        reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length;

    // Her yıldız (5'ten 1'e) için kaç yorum var?
    const starCounts = [5, 4, 3, 2, 1].map((star) => ({
        star,
        count: reviews.filter((review) => review.rating === star).length,
    }));

    // Yıldız seçiliyse yalnızca o yıldızdaki yorumlar gösterilir.
    const visibleReviews =
        starFilter === null
            ? reviews
            : reviews.filter((review) => review.rating === starFilter);

    // Yıldız seç (ya da Tümü) ve sayfayı yorumların başına kaydır.
    function selectStar(star: number | null) {
        setStarFilter(star);
        onScrollTo?.(chipRowY.current);
    }

    function toggleHelpful(index: number) {
        setHelpful((current) =>
            current.includes(index)
                ? current.filter((item) => item !== index)
                : [...current, index]
        );
    }

    // Tek bir yorum kartı.
    function renderReview(review: Review) {
        // Faydalı durumunu tüm listedeki sırayla tutarız ki filtre
        // değişince karışmasın.
        const index = reviews.indexOf(review);
        const isHelpful = helpful.includes(index);

        return (
            <View key={`${review.reviewerName}-${index}`} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {getInitials(review.reviewerName)}
                        </Text>
                    </View>
                    <Text style={styles.reviewerName}>
                        {maskName(review.reviewerName)}
                    </Text>
                    <Text style={styles.reviewDate}>
                        {new Date(review.date).toLocaleDateString('tr-TR')}
                    </Text>
                </View>

                <Text style={styles.stars}>{renderStars(review.rating)}</Text>
                <Text style={styles.reviewComment}>{review.comment}</Text>

                <Pressable
                    onPress={() => toggleHelpful(index)}
                    style={styles.helpfulButton}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isHelpful }}
                >
                    <Ionicons
                        name={isHelpful ? 'thumbs-up' : 'thumbs-up-outline'}
                        size={14}
                        color={isHelpful ? colors.primary : colors.textMuted}
                    />
                    <Text
                        style={[
                            styles.helpfulText,
                            isHelpful && { color: colors.primary },
                        ]}
                    >
                        Faydalı ({isHelpful ? 1 : 0})
                    </Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View>
            {/* Özet: ortalama puan + yıldız dağılımı */}
            <Pressable
                style={styles.summaryCard}
                onPress={() => selectStar(null)}
                accessibilityRole="button"
                accessibilityLabel="Tüm değerlendirmelere git"
            >
                <View style={styles.averageBox}>
                    <Text style={styles.averageNumber}>
                        {average.toLocaleString('tr-TR', {
                            minimumFractionDigits: 1,
                            maximumFractionDigits: 1,
                        })}
                    </Text>
                    <Text style={styles.stars}>{renderStars(average)}</Text>
                    <Text style={styles.reviewCount}>
                        {reviews.length} değerlendirme
                    </Text>
                </View>

                <View style={styles.distribution}>
                    {starCounts.map(({ star, count }) => (
                        <Pressable
                            key={star}
                            style={styles.distributionRow}
                            onPress={() => selectStar(count > 0 ? star : null)}
                            accessibilityRole="button"
                            accessibilityLabel={`${star} yıldızlı yorumlara git`}
                        >
                            <Text style={styles.distributionLabel}>{star}</Text>
                            <Ionicons name="star" size={11} color={colors.star} />
                            <View style={styles.barTrack}>
                                <View
                                    style={[
                                        styles.barFill,
                                        { width: `${(count / reviews.length) * 100}%` },
                                    ]}
                                />
                            </View>
                            <Text style={styles.distributionCount}>{count}</Text>
                        </Pressable>
                    ))}
                </View>
            </Pressable>

            {/* Yıldız çipleri: yalnızca seçilen yıldızdaki yorumları gösterir */}
            <View
                style={styles.chipRow}
                onLayout={(event) => {
                    chipRowY.current = event.nativeEvent.layout.y;
                }}
            >
                <Pressable
                    onPress={() => selectStar(null)}
                    style={[styles.chip, starFilter === null && styles.chipActive]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: starFilter === null }}
                >
                    <Text
                        style={[
                            styles.chipText,
                            starFilter === null && styles.chipTextActive,
                        ]}
                    >
                        Tümü
                    </Text>
                </Pressable>

                {starCounts
                    .filter(({ count }) => count > 0)
                    .map(({ star }) => (
                        <Pressable
                            key={star}
                            onPress={() => selectStar(star)}
                            style={[styles.chip, starFilter === star && styles.chipActive]}
                            accessibilityRole="button"
                            accessibilityLabel={`${star} yıldızlı yorumlar`}
                            accessibilityState={{ selected: starFilter === star }}
                        >
                            <Text
                                style={[
                                    styles.chipText,
                                    starFilter === star && styles.chipTextActive,
                                ]}
                            >
                                {star} ★
                            </Text>
                        </Pressable>
                    ))}
            </View>

            {/* Yorum kartları */}
            {visibleReviews.map(renderReview)}
        </View>
    );
}

function createStyles(colors: ThemeColors) {
    return StyleSheet.create({
        emptyText: {
            marginTop: 10,
            fontSize: 15,
            color: colors.textMuted,
        },
        summaryCard: {
            flexDirection: 'row',
            gap: 16,
            marginTop: 12,
            padding: 16,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 18,
        },
        averageBox: {
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 84,
        },
        averageNumber: {
            fontSize: 36,
            fontWeight: '700',
            color: colors.text,
        },
        stars: {
            marginTop: 2,
            fontSize: 14,
            letterSpacing: 1,
            color: colors.star,
        },
        reviewCount: {
            marginTop: 4,
            fontSize: 12,
            color: colors.textMuted,
        },
        distribution: {
            flex: 1,
            justifyContent: 'center',
            gap: 6,
        },
        distributionRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },
        distributionLabel: {
            width: 10,
            fontSize: 12,
            color: colors.textMuted,
        },
        barTrack: {
            flex: 1,
            height: 6,
            borderRadius: 3,
            backgroundColor: colors.border,
            overflow: 'hidden',
        },
        barFill: {
            height: '100%',
            borderRadius: 3,
            backgroundColor: colors.star,
        },
        distributionCount: {
            width: 16,
            textAlign: 'right',
            fontSize: 12,
            color: colors.textMuted,
        },
        chipRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 14,
        },
        chip: {
            paddingHorizontal: 14,
            paddingVertical: 7,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: colors.border,
        },
        chipActive: {
            backgroundColor: colors.primary,
            borderColor: colors.primary,
        },
        chipText: {
            fontSize: 13,
            fontWeight: '600',
            color: colors.textSecondary,
        },
        chipTextActive: {
            color: colors.onPrimary,
        },
        reviewCard: {
            marginTop: 12,
            padding: 14,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 16,
        },
        reviewHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            marginBottom: 8,
        },
        avatar: {
            width: 34,
            height: 34,
            borderRadius: 17,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.discountBadgeBackground,
        },
        avatarText: {
            fontSize: 13,
            fontWeight: '700',
            color: colors.discountBadgeText,
        },
        reviewerName: {
            flex: 1,
            fontSize: 14,
            fontWeight: '700',
            color: colors.text,
        },
        reviewDate: {
            fontSize: 12,
            color: colors.textFaint,
        },
        reviewComment: {
            marginTop: 6,
            fontSize: 15,
            lineHeight: 22,
            color: colors.textSecondary,
        },
        helpfulButton: {
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-start',
            gap: 6,
            marginTop: 10,
        },
        helpfulText: {
            fontSize: 12,
            color: colors.textMuted,
        },
    });
}