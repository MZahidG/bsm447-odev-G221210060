# CepVitrin

BSM447 Mobil Uygulama Geliştirme dönem ödevi: akıllı telefonları keşfetme ve kaydetme uygulaması.

| Alan | Değer |
| --- | --- |
| Öğrenci no | G221210060 |
| Konu | K03 - Online Mağaza (DummyJSON Products) |
| Varyant | a - Akıllı telefonlar |
| Ek kural | 5 - Yükleniyor ve hata ekranı; Tekrar dene |
| Kalıcı veri yöntemi | AsyncStorage (planlanan) |
| Teknoloji | React Native + Expo, TypeScript, React Navigation (planlanan) |
| Durum | Gereksinimler ve geliştirme planı hazır; uygulama henüz oluşturulmadı |

## Kapsam

- **Liste:** API'den telefonları `fetch` + `useEffect` ile alır; `FlatList`, `keyExtractor` ve harf duyarsız `TextInput` araması kullanır. Kartta ad, görsel ve fiyat bulunur.
- **Detay:** `route.params` üzerinden ürünü alır. Açıklama, marka, puan, stok, görseller ve yorumları gösterir. Kaydet / kayıttan çıkar düğmesi burada bulunur.
- **Kaydedilenler:** kaydedilen telefonları gösterir; uygulama kapatılıp açıldığında kayıtlar korunur.
- Liste ve Kaydedilenler alt sekmelerde; Detay bu sekmelerin üstünde Stack ekranıdır.
- İndirimli fiyat `price * (1 - discountPercentage / 100)` ile hesaplanır. Eski fiyat üstü çizili, yeni fiyat vurgulu gösterilir. `stock < 10` ise “Son N ürün” rozeti görünür.
- API isteği sırasında gösterge; başarısızlıkta hata mesajı ve “Tekrar dene” düğmesi görünür.

## Veri kaynağı

[DummyJSON akıllı telefonlar](https://dummyjson.com/products/category/smartphones)

Uygulama veriyi çalışma anında çekecek. API yanıtı projeye sabit JSON olarak eklenmeyecek. Ürün kimliği `id`; beklenen liste yolu `products`. API erişimi ve alanları uygulama geliştirme aşamasında doğrulanacak.

## Geliştirme

Henüz çalıştırılabilir Expo projesi yok. İkinci gün proje bu deponun köküne kurulacak. Güncel Expo Go ile uyumlu sürüm seçilerek React Navigation ve AsyncStorage eklenecek. Ayrıntılar: [10 günlük yol haritası](docs/YOL_HARITASI.md), [ekran ve mimari tasarım](docs/TASARIM.md).

## Ekran görüntüleri

Henüz çekilmedi. Gerçek uygulama tamamlandığında aşağıdaki üç ekran eklenecek:

- Liste: `docs/screenshots/liste.png`
- Detay: `docs/screenshots/detay.png`
- Kaydedilenler: `docs/screenshots/kaydedilenler.png`

## APK ve ekran kaydı

- APK bağlantısı: henüz üretilmedi. `preview` profiliyle APK oluşturulup telefonda/emülatörde denendikten sonra Release bağlantısı eklenecek.
- En fazla 1 dakikalık ekran kaydı: henüz hazırlanmadı. Üç ekranı ve uygulamayı yeniden açtıktan sonra kayıtların durduğunu gösterecek.

## Teslim

15 Aralık 2026, 23.59'a kadar OBİS'e `G221210060_BSM447.zip` yüklenmeli. Kontrol günü: 24 Aralık 2026; kesin saat OBİS randevu listesinde. [Teslim kontrol listesi](docs/TESLIM.md).

En az 10 anlamlı commit, en az 10 farklı gerçek günde gerekli. Geçmiş tarihli veya boş commit kullanılmayacak. Bu repo şu anda yalnızca ilk gün hazırlığını içerir.
