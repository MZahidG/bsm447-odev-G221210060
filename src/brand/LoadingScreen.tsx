import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
    AccessibilityInfo,
    Animated,
    Easing,
    Platform,
    StyleSheet,
    View,
} from 'react-native';
import Svg, {
    Circle,
    Defs,
    LinearGradient,
    RadialGradient,
    Rect,
    Stop,
} from 'react-native-svg';
import { MarkPiece, TeknovaWordmark } from './TeknovaMark';
import { brandColors, markGeometry } from './tokens';

type LoadingScreenProps = {
    /** Uygulama gerçekten kullanıma hazır olduğunda true olur. */
    ready: boolean;
    /** İlk kare çizildiğinde çağrılır (native splash'i gizlemek için). */
    onFirstLayout?: () => void;
    /** Çıkış animasyonu bitince çağrılır; ekran bundan sonra kaldırılır. */
    onFinish: () => void;
};

const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
// Web'de native animasyon modülü yok; yedek yolda Animated.loop tek turda
// kaldığı için orada JS sürücüsü kullanılır. Telefonda animasyonlar native.
const useNativeDriver = Platform.OS !== 'web';
// Telefonda önce native splash (assets/splash-icon.png) görünür: T sembolü
// ve TEKNOVA yazısı. Bu ekran onunla aynı boyut ve konumda, logo zaten
// görünür halde başlar; böylece geçişte hiçbir şey zıplamaz. Web'de native
// splash olmadığından logo kendi giriş animasyonuyla belirir.
// Boyalı duvarın ana geçişi (yukarıdan aşağı): lacivert → mavi → yeşil.
const wallStops = [
    [0, '#0C1730'],
    [0.2, '#1A3866'],
    [0.42, '#2B5F8C'],
    [0.6, '#2C6670'],
    [0.8, '#2D6640'],
    [1, '#1B4226'],
] as const;

// Geçişi canlandıran yumuşak boya lekeleri (100×100 alanda).
const wallPatches = [
    { cx: 50, cy: -6, r: 52, color: '#08122A', opacity: 0.6 }, // üstte derin lacivert
    { cx: 84, cy: 34, r: 42, color: '#4A86B2', opacity: 0.32 }, // sağda açık mavi
    { cx: 14, cy: 40, r: 34, color: '#1E4C7C', opacity: 0.35 }, // solda koyu mavi
    { cx: 16, cy: 74, r: 46, color: '#3E7C3A', opacity: 0.42 }, // solda yeşil
    { cx: 76, cy: 66, r: 30, color: '#3F7A86', opacity: 0.25 }, // mavi-yeşil sızıntı
    { cx: 64, cy: 96, r: 40, color: '#245A30', opacity: 0.4 }, // altta koyu yeşil
    { cx: 50, cy: 118, r: 46, color: '#0A1A10', opacity: 0.55 }, // alt kenar gölgesi
];

const hasNativeSplash = Platform.OS !== 'web';
// app.json'daki splash "imageWidth" değeriyle aynı olmalı.
const MARK_SIZE = 112;
const WORDMARK_GAP = 25;
const WORDMARK_HEIGHT = 14;

function useReduceMotion() {
    const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);

    useEffect(() => {
        let active = true;

        AccessibilityInfo.isReduceMotionEnabled()
            .then((value) => active && setReduceMotion(value))
            .catch(() => active && setReduceMotion(false));

        const subscription = AccessibilityInfo.addEventListener(
            'reduceMotionChanged',
            setReduceMotion
        );

        return () => {
            active = false;
            subscription.remove();
        };
    }, []);

    return reduceMotion;
}

export default function LoadingScreen({
    ready,
    onFirstLayout,
    onFinish,
}: LoadingScreenProps) {
    const reduceMotion = useReduceMotion();
    const markSize = MARK_SIZE;
    const logoStart = hasNativeSplash ? 1 : 0;

    const bar = useRef(new Animated.Value(logoStart)).current;
    const stem = useRef(new Animated.Value(logoStart)).current;
    const barCenterY =
        markGeometry.bar.y + markGeometry.bar.height / 2;
    const wordmark = useRef(new Animated.Value(logoStart)).current;
    const glow = useRef(new Animated.Value(0)).current;
    const exit = useRef(new Animated.Value(0)).current;

    const [introDone, setIntroDone] = useState(false);
    const exiting = useRef(false);

    // 1) Giriş: boyalı duvar arkada belirir. Web'de ayrıca
    //    kol açılır → gövde uzar → yazı gelir.
    useEffect(() => {
        if (reduceMotion === null) {
            return;
        }

        const fade = (value: Animated.Value, delay: number, duration: number) =>
            Animated.timing(value, {
                toValue: 1,
                delay: reduceMotion ? 0 : delay,
                duration: reduceMotion ? 180 : duration,
                easing: easeOut,
                useNativeDriver,
            });

        const intro = Animated.parallel(
            hasNativeSplash
                ? [fade(glow, 0, 600)]
                : [
                      fade(glow, 0, 600),
                      fade(bar, 0, 480),
                      fade(stem, 200, 560),
                      fade(wordmark, 380, 420),
                  ]
        );

        intro.start(({ finished }) => finished && setIntroDone(true));

        return () => intro.stop();
    }, [reduceMotion, bar, stem, wordmark, glow]);

    // 2) Çıkış: uygulama hazır ve giriş tamamlandıysa yumuşakça kaybol.
    useEffect(() => {
        if (!ready || !introDone || exiting.current) {
            return;
        }

        exiting.current = true;

        Animated.timing(exit, {
            toValue: 1,
            duration: reduceMotion ? 200 : 420,
            easing: Easing.out(Easing.quad),
            useNativeDriver,
        }).start(() => onFinish());
    }, [ready, introDone, reduceMotion, exit, onFinish]);

    const containerStyle = {
        opacity: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
    };

    const groupStyle = {
        transform: reduceMotion
            ? []
            : [
                  {
                      scale: exit.interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 1.04],
                      }),
                  },
              ],
    };

    const pieceBox = { width: markSize, height: markSize };

    return (
        <Animated.View
            style={[styles.container, containerStyle]}
            onLayout={onFirstLayout}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Teknova yükleniyor"
            accessibilityState={{ busy: !ready }}
        >
            <StatusBar style="light" />

            {/* Boyalı duvar: renk üstte lacivertten başlar, maviye açılır ve
                aşağıda yeşile döner. Üstüne serpilen yumuşak, yarı saydam
                lekeler geçişi fırça izi gibi düzensizleştirir. Görüntü ekrana
                gerilir (oran korunmaz), lekeler her ekranda geniş elipsler olur. */}
            <Animated.View
                pointerEvents="none"
                style={[StyleSheet.absoluteFill, { opacity: glow }]}
            >
                <Svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                >
                    <Defs>
                        <LinearGradient id="wall-base" x1="0.62" y1="0" x2="0.38" y2="1">
                            {wallStops.map(([offset, color]) => (
                                <Stop key={offset} offset={offset} stopColor={color} />
                            ))}
                        </LinearGradient>
                        {wallPatches.map(({ color, opacity }, index) => (
                            <RadialGradient
                                key={index}
                                id={`wall-patch-${index}`}
                                cx="50%"
                                cy="50%"
                                r="50%"
                            >
                                <Stop offset="0" stopColor={color} stopOpacity={opacity} />
                                <Stop offset="0.55" stopColor={color} stopOpacity={opacity * 0.45} />
                                <Stop offset="1" stopColor={color} stopOpacity={0} />
                            </RadialGradient>
                        ))}
                    </Defs>
                    <Rect x="0" y="0" width="100" height="100" fill="url(#wall-base)" />
                    {wallPatches.map(({ cx, cy, r }, index) => (
                        <Circle
                            key={index}
                            cx={cx}
                            cy={cy}
                            r={r}
                            fill={`url(#wall-patch-${index})`}
                        />
                    ))}
                </Svg>
            </Animated.View>

            <Animated.View style={[styles.group, groupStyle]}>
                <View style={pieceBox}>
                    {/* Kol ortadan iki yana açılır (yalnızca web'de). */}
                    <Animated.View
                        style={[
                            StyleSheet.absoluteFill,
                            {
                                opacity: bar,
                                transformOrigin: `50% ${barCenterY}%`,
                                transform: reduceMotion
                                    ? []
                                    : [
                                          {
                                              scaleX: bar.interpolate({
                                                  inputRange: [0, 1],
                                                  outputRange: [0.26, 1],
                                              }),
                                          },
                                      ],
                            },
                        ]}
                    >
                        <MarkPiece piece="bar" size={markSize} />
                    </Animated.View>

                    {/* Gövde aşağı doğru uzar (yalnızca web'de). */}
                    <Animated.View
                        style={[
                            StyleSheet.absoluteFill,
                            {
                                opacity: stem,
                                transformOrigin: `50% ${markGeometry.stem.y}%`,
                                transform: reduceMotion
                                    ? []
                                    : [
                                          {
                                              scaleY: stem.interpolate({
                                                  inputRange: [0, 1],
                                                  outputRange: [0.3, 1],
                                              }),
                                          },
                                      ],
                            },
                        ]}
                    >
                        <MarkPiece piece="stem" size={markSize} />
                    </Animated.View>
                </View>

                <Animated.View
                    style={{
                        marginTop: WORDMARK_GAP,
                        opacity: wordmark,
                    }}
                >
                    <TeknovaWordmark
                        height={WORDMARK_HEIGHT}
                        color={brandColors.white}
                    />
                </Animated.View>
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: brandColors.night,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    group: {
        alignItems: 'center',
    },
});
