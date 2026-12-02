import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View, } from 'react-native';
import { SafeAreaProvider, SafeAreaView, } from 'react-native-safe-area-context';
import { fetchProducts } from './src/services/product';
import type { Product } from './src/types/product';
import { calculateDiscountedPrice, formatPrice, } from './src/utils/pricing';

export default function App() {
  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchProducts();

        if (active) {
          setProducts(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Bağlantı kurulamadı. Lütfen tekrar dene.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, [retryCount]);

  const normalizedSearch = searchText.trim().toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedSearch)
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Teknova</Text>
        <Text style={styles.subtitle}>Yeni telefonunu keşfet.</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Telefon ara"
          placeholderTextColor="#64748B"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Telefon ara"
        />
        {loading ? (
          <View style={styles.stateContainer}>
            <ActivityIndicator size="large" color="#2457E6" />
            <Text style={styles.stateTitle}>Telefonlar yükleniyor…</Text>
          </View>
        ) : error ? (
          <View style={styles.stateContainer}>
            <Text style={styles.stateTitle}>Ürünler yüklenemedi</Text>
            <Text style={styles.stateDescription}>{error}</Text>

            <Pressable
              style={styles.retryButton}
              onPress={() => setRetryCount((count) => count + 1)}
              accessibilityRole="button"
            >
              <Text style={styles.retryButtonText}>Tekrar dene</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            style={styles.productList}
            contentContainerStyle={styles.listContent}
            data={filteredProducts}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Sonuç bulunamadı.</Text>
            }
            keyExtractor={(item) => String(item.id)}
            keyboardDismissMode="on-drag"
            renderItem={({ item }) => (
              <View style={styles.productCard}>
                <Image
                  source={{ uri: item.thumbnail }}
                  style={styles.productImage}
                  resizeMode="contain"
                  accessibilityLabel={`${item.title} ürün görseli`}
                />

                <View style={styles.productInfo}>
                  <Text style={styles.productBrand}>
                    {item.brand ?? 'Akıllı telefon'}
                  </Text>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.originalPrice}>
                    {formatPrice(item.price)}
                  </Text>

                  <Text style={styles.discountedPrice}>
                    {formatPrice(
                      calculateDiscountedPrice(item.price, item.discountPercentage)
                    )}
                  </Text>
                  <View style={styles.badgeRow}>
                    {item.discountPercentage > 0 && (
                      <Text style={styles.discountBadge}>
                        %{item.discountPercentage.toLocaleString('tr-TR')} indirim
                      </Text>
                    )}

                    {item.stock < 10 && (
                      <Text style={styles.stockBadge}>
                        Son {item.stock} ürün
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            )}
          />
        )}
        <StatusBar style="dark" />
      </SafeAreaView>
    </SafeAreaProvider>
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
    fontSize: 36,
    fontWeight: '700',
    color: '#142033',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#64748B',
  },
  searchInput: {
    marginTop: 24,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7F0',
    borderRadius: 14,
    fontSize: 16,
    color: '#142033',
  }, productList: {
    flex: 1,
    marginTop: 24,
  },
  listContent: {
    paddingBottom: 24,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7F0',
    borderRadius: 18,
  },
  productBrand: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  productName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#142033',
  }, productImage: {
    width: 100,
    height: 120,
    backgroundColor: '#F5F7FB',
    borderRadius: 12,
  },
  productInfo: {
    flex: 1,
  }, originalPrice: {
    marginTop: 12,
    fontSize: 13,
    color: '#64748B',
    textDecorationLine: 'line-through',
  },
  discountedPrice: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '700',
    color: '#2457E6',
  }, badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#E8EFFF',
    color: '#2457E6',
    fontSize: 12,
    fontWeight: '600',
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#FFF3D6',
    color: '#92400E',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyText: {
    paddingVertical: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#64748B',
  }, stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  stateTitle: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: '700',
    color: '#142033',
    textAlign: 'center',
  },
  stateDescription: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: '#64748B',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 24,
    minHeight: 48,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#2457E6',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});