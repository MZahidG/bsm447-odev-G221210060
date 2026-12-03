import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SavedProductsScreen() {
    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <Text style={styles.title}>Kaydedilenler</Text>
            <Text style={styles.subtitle}>
                Beğendiğin telefonlar bir arada.
            </Text>

            <View style={styles.emptyContainer}>
                <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
                <Text style={styles.emptyDescription}>
                    Beğendiğin telefonları burada sakla.
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#142033',
    },
    subtitle: {
        marginTop: 8,
        fontSize: 16,
        color: '#64748B',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 32,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#142033',
    },
    emptyDescription: {
        marginTop: 8,
        fontSize: 15,
        lineHeight: 22,
        color: '#64748B',
        textAlign: 'center',
    },
});