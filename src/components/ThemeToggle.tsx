import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useTheme } from '../theme/ThemeContext';

/**
 * Yuvarlak tema butonu. İçindeki simge, dokununca geçilecek temayı gösterir:
 * koyu temada güneş (açığa geç), açık temada ay (koyuya geç).
 */
export default function ThemeToggle() {
    const { isDark, colors, toggleTheme } = useTheme();

    return (
        <Pressable
            onPress={toggleTheme}
            hitSlop={6}
            style={({ pressed }) => [
                styles.button,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    opacity: pressed ? 0.7 : 1,
                },
            ]}
            accessibilityRole="button"
            accessibilityLabel={
                isDark ? 'Açık temaya geç' : 'Koyu temaya geç'
            }
        >
            <Ionicons
                name={isDark ? 'sunny' : 'moon'}
                size={20}
                color={isDark ? colors.star : colors.primary}
            />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
