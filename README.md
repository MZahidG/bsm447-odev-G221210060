# Teknova

**Akıllı telefonları keşfet, detaylarını incele, favorilerini kaydet.**

Teknova, akıllı telefonları sade ve modern bir arayüzde bir araya getirmeyi amaçlayan mobil mağaza projesidir. Sakarya Üniversitesi BSM447 Mobil Uygulama Geliştirme dersi dönem ödevi kapsamında hazırlanacaktır.

> **Proje durumu:** Uygulama çalışıyor. Ürünler, Ürün Detayı ve Kaydedilenler ekranları tamamlandı; Expo Go ile telefonda denendi. APK, ekran görüntüleri ve ekran kaydı hazırlanıyor.

## Ödev bilgileri

| Alan | Değer |
| --- | --- |
| Öğrenci no | G221210060 |
| Konu | K03 - Online Mağaza (DummyJSON Products) |
| Varyant | A - Akıllı telefonlar |
| Ek kural | 5 - Yükleniyor göstergesi, hata mesajı ve Tekrar dene |
| Uygulama adı | Teknova |
| GitHub deposu | bsm447-odev-G221210060 |
| Kalıcı veri yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |
| Teknoloji | React Native + Expo, TypeScript, React Navigation (Bottom Tab + Native Stack) |

## Planlanan ekranlar

| Ekran | İçerik |
| --- | --- |
| Ürünler | Telefon görselleri, ürün adları, normal ve indirimli fiyatlar; büyük/küçük harfe duyarsız arama |
| Ürün Detayı | Büyük ürün görselleri, marka, açıklama, fiyatlar, puan, stok, yorumlar ve kaydetme düğmesi |
| Kaydedilenler | Kaydedilen telefonlar, ürün detayına geçiş ve boş liste görünümü |

Ürünler ve Kaydedilenler alt sekmelerde yer alır. Ürün Detayı geri dönüşlü ayrı bir ekran olarak açılır. Kaydedilen ürünler AsyncStorage ile telefonda saklanır; uygulama kapatılıp yeniden açıldığında korunur.

### Konuya özel gereksinimler

- İndirimli fiyat, normal fiyat ve indirim yüzdesinden hesaplanacak; normal fiyat üstü çizili, indirimli fiyat vurgulu gösterilecek.
- Stok 10'un altındaysa **“Son N ürün”** rozeti gösterilecek.

### Ek kural 5: Yükleniyor ve hata durumları

- Veri beklenirken dönen gösterge ve **“Telefonlar yükleniyor…”** mesajı görünecek.
- Bağlantı hatasında açıklayıcı mesaj ve **“Tekrar dene”** düğmesi bulunacak.
- Arama sonucu yoksa ve kaydedilenler boşsa uygun boş durum görünümleri kullanılacak.

## Görsel kimlik

Teknova'nın ilk logo konsepti, telefon çerçevesiyle T harfini birleştirir. Arayüzde açık zemin, beyaz kartlar, koyu lacivert metinler ve kobalt mavisi vurgu kullanılacak. Yüksek okunabilirlik, sade ürün kartları ve kolay erişilen eylemler önceliklidir.

Logo ilk konsept olarak seçildi; ekranların nihai görsel tasarımı henüz onaylanmadı.

## Veri kaynağı

[DummyJSON akıllı telefonlar](https://dummyjson.com/products/category/smartphones)

Telefon kataloğu uygulama çalışırken bu kaynaktan alınacak; sabit bir katalog dosyası kullanılmayacak. API erişimi ve veri alanları geliştirme aşamasında doğrulanacak.

## Yol haritası

- [10 günlük geliştirme ve commit planı](docs/YOL_HARITASI.md)
- [İlk ekran ve mimari planı](docs/TASARIM.md) — önceki CepVitrin adıyla hazırlanmış başlangıç belgesi; Teknova tasarımına göre güncellenecek.
- [Teslim kontrol listesi](docs/TESLIM.md)

## Ekran görüntüleri

Henüz çalışan uygulamadan ekran görüntüsü alınmadı. Uygulama tamamlandığında burada üç gerçek ekran görüntüsü yer alacak:

- Ürünler
- Ürün Detayı
- Kaydedilenler

Tasarım taslakları, gerçek uygulama ekran görüntüsü olarak sunulmayacak.

## APK ve ekran kaydı

- APK bağlantısı: henüz üretilmedi. Android cihazda veya emülatörde doğrulandıktan sonra GitHub Releases bağlantısı eklenecek.
- En fazla 1 dakikalık ekran kaydı: henüz hazırlanmadı. Üç ekranı ve uygulamayı yeniden açtıktan sonra kayıtların durduğunu gösterecek.

## Teslim

15 Aralık 2026, 23.59'a kadar OBİS'e `G221210060_BSM447.zip` yüklenmeli. Kontrol günü: 24 Aralık 2026; kesin saat OBİS randevu listesinde. [Teslim kontrol listesi](docs/TESLIM.md).

En az 10 anlamlı commit, en az 10 farklı gerçek günde gerekli. Çalışma, gerçek ilerlemeyi açıklayan commit'lerle kaydedilecek; commit tarihleri değiştirilmeyecek.
