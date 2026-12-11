// Teknova marka kimliği: renkler ve logo geometrisi tek yerde tutulur.
// Sembol turkuazdan uygulamanın mavisine (#2457E6) yumuşakça geçen tek
// bir çapraz renk akışıyla boyanır.

export const brandColors = {
    /** Uygulamanın metin laciverti; tek renk sembol ve yazı rengi. */
    ink: '#142033',
    /** Açılış ekranı ve uygulama ikonu zemini. */
    night: '#0B1422',
    /** Akışın başladığı turkuaz. */
    turquoise: '#1FD1E0',
    /** Uygulamanın vurgu mavisi; akışın son durağı. */
    blue: '#2457E6',
    paper: '#F5F7FB',
    white: '#FFFFFF',
} as const;

/**
 * Sembol: 100×100 alanda "şerit T". İki yuvarlak uçlu şeritten oluşur:
 * - Kol (bar): 76×20
 * - Gövde (stem): 20×68
 * İki parça da aynı çapraz renk akışını paylaşır; bu yüzden birleşim yeri
 * görünmez, T tek parça gibi okunur ve hiçbir ucu ayrıca koyulaşmaz.
 * Sınır kutusu x 12–88, y 16–84.
 */
export const markGeometry = {
    viewBox: '0 0 100 100',
    bar: { x: 12, y: 16, width: 76, height: 20, r: 10 },
    stem: { x: 40, y: 16, width: 20, height: 68, r: 10 },
} as const;

type GradientStop = readonly [offset: number, color: string];

/**
 * Sol üstten sağ alta akan tek degrade: turkuazdan uygulamanın mavisine.
 * Kolun sol ucu turkuaz, sağ ucu açık mavi, gövdenin alt ucu marka mavisi
 * olur. Laciverte inilmez; renk her yerde aynı hızda, yumuşakça değişir.
 */
export const markGradient = {
    vector: { x1: 20, y1: 16, x2: 70, y2: 84 },
    stops: [
        [0, '#22D3EE'],
        [0.4, '#1AA6E8'],
        [0.75, '#2370E6'],
        [1, brandColors.blue],
    ] as readonly GradientStop[],
} as const;

/**
 * TEKNOVA yazısı: 20 birim büyük harf yüksekliğinde, 2.6 birim tek kalınlıkta
 * çizgilerle elle kurulmuş geometrik harfler. Sivri birleşim uçları yazı
 * bandına kırpılarak N, V ve A harflerinde düz tepeler elde edilir.
 * O harfi, sembolün yuvarlak uçlarıyla aynı tam daire formundadır.
 */
export const wordmarkGeometry = {
    width: 150,
    height: 20,
    stroke: 2.6,
    paths: [
        'M0 1.3H15M7.5 1.3V20', // T
        'M34 1.3H23.3V18.7H34M23.3 10H33', // E
        'M42.3 0V20M55 0L42.3 12.4M48 6.9L55.4 20', // K
        'M63.3 20V0L75.7 20V0', // N
        'M111 -3L119 20.6L127 -3', // V
        'M134 23L142 -0.6L150 23M137.3 13.5H146.7', // A
    ],
    /** O harfi: merkez ve çizgi merkez yarıçapı. */
    o: { cx: 94.2, cy: 10, r: 8.9 },
} as const;
