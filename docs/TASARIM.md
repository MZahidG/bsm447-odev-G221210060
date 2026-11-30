# CepVitrin ekran ve mimari tasarımı

Kapsam: telefon kataloğu ve favoriler. Ödeme, sepet veya üyelik gerektirmeyen, üç ekranlı bir ödev uygulaması.

## Görsel yön

Açık gri zemin, beyaz kartlar, koyu lacivert metin ve turkuaz vurgu. Fiyat büyük, eski fiyat küçük ve üstü çizili; düşük stok rozeti turuncu. Başlıklar Türkçe; API ürün adları ve açıklamaları kaynak dilinde kalabilir. Dokunma alanları en az 44 pt, kart görselleri `contain`, uzun başlıklar iki satır. İkon fikri: telefon çerçevesi içinde özgün bir C işareti; nihai PNG app.json içindeki icon alanına bağlanacak.

## Ekranlar

**Liste:** CepVitrin başlığı, “Akıllı telefonlar” alt metni, arama alanı, telefon kartları. Kartta görsel, ürün adı, eski/yeni fiyat ve gerekli stok rozeti. Kart dokunuşu Detay'ı açar. Veri beklenirken gösterge, başarısızlıkta açıklama ve Tekrar dene görünür.

**Detay:** geri düğmesi ve ürün adı, büyük görseller, marka ve puan, fiyatlar, stok, açıklama, yorumlar ve Kaydet / Kaydedilenlerden çıkar düğmesi. İki farklı listeden de aynı Detay ekranına gidilir.

**Kaydedilenler:** aynı ürün kartı bileşeni; boşken “Henüz kayıt yok”. Karttan Detay'a gidilir. Kayıt kalıcılığı ilk açılışta yüklenir; okuma bitmeden boş dizi diske yazılmaz.

## Navigasyon

```text
NavigationContainer
  RootStack
    AnaSekmeler (Bottom Tabs)
      Liste
      Kaydedilenler
    Detay ({ product })
```

Detay seçili ürünü `route.params.product` ile alır. Modül seviyesinde seçili ürün globali tutulmaz. Favoriler Context + hook ile paylaşılabilir; bu, detay verisini navigasyon parametresiyle taşıma şartını değiştirmez.

## Planlanan dosya yapısı

```text
App.tsx
src/
  navigation/AppNavigator.tsx
  screens/ProductListScreen.tsx
  screens/ProductDetailScreen.tsx
  screens/SavedScreen.tsx
  components/ProductCard.tsx
  components/PriceBlock.tsx
  components/RequestState.tsx
  services/products.ts
  storage/savedProducts.ts
  context/SavedProductsContext.tsx
  types/product.ts
  utils/price.ts
assets/
docs/screenshots/
```

Bu dizinler henüz uygulanmadı; 2-9. günlerde ihtiyaç oldukça oluşturulacak.

## Veri ve durum

- API sabiti: `https://dummyjson.com/products/category/smartphones`.
- Servis `response.ok` ve `products` dizisini doğrular; hata ekrana taşınır. İstek sürekli tekrarlanmaz; unmount sonrası state güncellemesi engellenir.
- Liste state'i: `products`, `query`, `loading`, `error`. Filtre türetilir; asıl dizi bozulmaz.
- `Product`: id, title, thumbnail, price, discountPercentage, description, brand, rating, stock, images, reviews. İsteğe bağlı alanlar boşsa arayüz güvenli karşılık gösterir.
- Fiyat hesabı tek yardımcı fonksiyonda; gösterim iki ondalık. Fiyatın para birimi API dokümanından doğrulanır, TL etiketi varsayılmaz.
- AsyncStorage anahtarı: `@cepvitrin/saved-products:v1`; kaydedilen ürünlerin yalnızca gerekli alanları tutulur. Yeni katalog verisi her zaman API'den gelir.
- Favoriler yüklenirken hazır olma durumu tutulur. Yazma başarısızlığında kullanıcı bilgilendirilir ve başarısız kayıt başarılı gibi gösterilmez. Hızlı art arda işlemler veri kaybetmemeli.

## Anlatabilmen gerekenler

`useEffect` ne zaman çalışıyor; `fetch` neden async; `FlatList` anahtarı neden id; arama neden asıl diziyi değiştirmiyor; `route.params` nasıl geliyor; AsyncStorage neden state'ten farklı; indirim hesabı nasıl yapılıyor; catch ve finally ne işe yarıyor. Her gün eklediğin kodu telefonda deneyip bu sorular üzerinden kendin açıkla.
