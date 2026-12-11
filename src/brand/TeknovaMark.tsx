import { View } from 'react-native';
import Svg, {
    Circle,
    ClipPath,
    Defs,
    G,
    LinearGradient,
    Path,
    Rect,
    Stop,
} from 'react-native-svg';
import {
    brandColors,
    markGeometry,
    markGradient,
    wordmarkGeometry,
} from './tokens';

/** light: açık zemin için, dark: koyu zemin için, mono: tek renk baskı. */
export type BrandTone = 'light' | 'dark' | 'mono';

export type MarkPieceName = 'bar' | 'stem';

function MarkShape({
    piece,
    tone,
    monoColor,
}: {
    piece: MarkPieceName;
    tone: BrandTone;
    monoColor?: string;
}) {
    const g = markGeometry[piece];
    const mono = tone === 'mono' ? monoColor ?? brandColors.ink : null;
    // Kimlik zemin tonunu içerir: web'de aynı sayfadaki açık ve koyu
    // logolar birbirinin degradesini ezmesin. Degrade userSpaceOnUse olduğu
    // için iki parça ayrı çizilse de renkleri kesintisiz birleşir.
    const id = `teknova-${piece}-${tone}`;

    return (
        <>
            {!mono && (
                <Defs>
                    <LinearGradient
                        id={id}
                        gradientUnits="userSpaceOnUse"
                        {...markGradient.vector}
                    >
                        {markGradient.stops.map(([offset, color]) => (
                            <Stop key={offset} offset={offset} stopColor={color} />
                        ))}
                    </LinearGradient>
                </Defs>
            )}
            <Rect
                x={g.x}
                y={g.y}
                width={g.width}
                height={g.height}
                rx={g.r}
                ry={g.r}
                fill={mono ?? `url(#${id})`}
            />
        </>
    );
}

type MarkPieceProps = {
    piece: MarkPieceName;
    size: number;
    tone?: BrandTone;
};

/** Sembolün tek bir parçası; açılış animasyonunda parçalar ayrı oynatılır. */
export function MarkPiece({ piece, size, tone = 'dark' }: MarkPieceProps) {
    return (
        <Svg width={size} height={size} viewBox={markGeometry.viewBox}>
            <MarkShape piece={piece} tone={tone} />
        </Svg>
    );
}

type TeknovaMarkProps = {
    size?: number;
    tone?: BrandTone;
    monoColor?: string;
};

/** Teknova T sembolü: turkuazdan maviye çapraz akan iki şeritten T. */
export function TeknovaMark({
    size = 48,
    tone = 'light',
    monoColor,
}: TeknovaMarkProps) {
    return (
        <Svg
            width={size}
            height={size}
            viewBox={markGeometry.viewBox}
            accessibilityRole="image"
            accessibilityLabel="Teknova"
        >
            <MarkShape piece="bar" tone={tone} monoColor={monoColor} />
            <MarkShape piece="stem" tone={tone} monoColor={monoColor} />
        </Svg>
    );
}

type TeknovaWordmarkProps = {
    /** Büyük harf yüksekliği (dp). Genişlik orana göre hesaplanır. */
    height?: number;
    color?: string;
};

/** Özel çizimli TEKNOVA yazısı. */
export function TeknovaWordmark({
    height = 16,
    color = brandColors.ink,
}: TeknovaWordmarkProps) {
    const { width, height: baseHeight, stroke, paths, o } = wordmarkGeometry;

    return (
        <Svg
            width={(height * width) / baseHeight}
            height={height}
            viewBox={`0 0 ${width} ${baseHeight}`}
            accessibilityRole="image"
            accessibilityLabel="TEKNOVA"
        >
            <Defs>
                <ClipPath id="teknova-band">
                    <Rect x={-1} y={0} width={width + 2} height={baseHeight} />
                </ClipPath>
            </Defs>
            <G
                clipPath="url(#teknova-band)"
                fill="none"
                stroke={color}
                strokeWidth={stroke}
                strokeMiterlimit={20}
            >
                {paths.map((d) => (
                    <Path key={d} d={d} />
                ))}
                <Circle cx={o.cx} cy={o.cy} r={o.r} />
            </G>
        </Svg>
    );
}

type TeknovaLogoProps = {
    /** stacked: sembol üstte; horizontal: sembol solda. */
    layout?: 'stacked' | 'horizontal';
    markSize?: number;
    tone?: BrandTone;
};

/** Sembol + TEKNOVA yazısından oluşan alternatif logo versiyonu. */
export function TeknovaLogo({
    layout = 'horizontal',
    markSize = 40,
    tone = 'light',
}: TeknovaLogoProps) {
    const textColor =
        tone === 'dark' ? brandColors.white : brandColors.ink;
    // Yazı yüksekliği ve boşluk sembol boyutuna oranla sabit tutulur.
    const textHeight = Math.round(
        markSize * (layout === 'horizontal' ? 0.3 : 0.16)
    );
    const gap = markSize * (layout === 'horizontal' ? 0.32 : 0.36);

    return (
        <View
            style={{
                flexDirection: layout === 'horizontal' ? 'row' : 'column',
                alignItems: 'center',
                gap,
            }}
            accessible
            accessibilityRole="image"
            accessibilityLabel="Teknova"
        >
            <TeknovaMark size={markSize} tone={tone} />
            <TeknovaWordmark height={textHeight} color={textColor} />
        </View>
    );
}
