// Uygulamanın açık ve koyu tema renkleri. İki tema da aynı anahtarlara
// sahiptir; ekranlar renk yazmak yerine buradaki adları kullanır.

export type ThemeColors = {
    /** Ekran zemini. */
    background: string;
    /** Kart, arama kutusu ve sekme çubuğu zemini. */
    surface: string;
    /** Ürün görsellerinin arkasındaki kutu. */
    imageBackground: string;
    border: string;
    /** Başlıklar ve ana metin. */
    text: string;
    /** Açıklama ve yorum metni. */
    textSecondary: string;
    /** Marka adı, alt başlık, eski fiyat gibi ikincil bilgiler. */
    textMuted: string;
    /** Tarih, boş durum simgesi gibi en sönük öğeler. */
    textFaint: string;
    /** Vurgu rengi: indirimli fiyat, düğmeler, seçili sekme. */
    primary: string;
    /** Vurgu renginin üstündeki yazı. */
    onPrimary: string;
    discountBadgeBackground: string;
    discountBadgeText: string;
    stockBadgeBackground: string;
    stockBadgeText: string;
    star: string;
};

export const lightColors: ThemeColors = {
    background: '#F5F7FB',
    surface: '#FFFFFF',
    imageBackground: '#F5F7FB',
    border: '#E2E7F0',
    text: '#142033',
    textSecondary: '#475569',
    textMuted: '#64748B',
    textFaint: '#94A3B8',
    primary: '#2457E6',
    onPrimary: '#FFFFFF',
    discountBadgeBackground: '#E8EFFF',
    discountBadgeText: '#2457E6',
    stockBadgeBackground: '#FFF3D6',
    stockBadgeText: '#92400E',
    star: '#F59E0B',
};

// Koyu tema, açılış ekranının lacivertinden (#0B1422) türetilir.
export const darkColors: ThemeColors = {
    background: '#0B1422',
    surface: '#131F33',
    imageBackground: '#1A2840',
    border: '#22324D',
    text: '#E8EEF8',
    textSecondary: '#B4C0D3',
    textMuted: '#93A3BC',
    textFaint: '#6B7C96',
    // Lacivert zeminde okunabilsin diye marka mavisinin açık tonu.
    primary: '#5B8CFF',
    onPrimary: '#FFFFFF',
    discountBadgeBackground: 'rgba(91, 140, 255, 0.16)',
    discountBadgeText: '#9DBBFF',
    stockBadgeBackground: 'rgba(245, 158, 11, 0.16)',
    stockBadgeText: '#FBBF24',
    star: '#F59E0B',
};
