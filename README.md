# Teknova

Teknova, akıllı telefonları listeleyen, detaylarını gösteren ve beğenilen telefonları kaydetmeye yarayan bir mobil mağaza uygulaması. Sakarya Üniversitesi BSM447 Mobil Uygulama Geliştirme dersinin dönem ödevi için hazırladım.

## Ödev bilgileri

| Alan | Değer |
| --- | --- |
| Öğrenci no | G221210060 |
| Konu | K03 - Online Mağaza (DummyJSON Products) |
| Varyant | A - Akıllı telefonlar |
| Ek kural | 5 - Yükleniyor göstergesi, hata mesajı ve Tekrar dene |
| Uygulama adı | Teknova |
| Kalıcı veri | AsyncStorage |
| Kullanılanlar | React Native, Expo, TypeScript, React Navigation (Bottom Tab + Native Stack) |

## Ekranlar

**Ürünler:** Telefonlar DummyJSON'dan çekilip listeleniyor. Her kartta görsel, marka, ad, eski ve indirimli fiyat var. Üstteki arama kutusu büyük/küçük harfe bakmadan ada göre filtreliyor.

**Ürün Detayı:** Seçilen telefon `route.params` ile geliyor. Görseller arasında geçiş yapılabiliyor. Marka, açıklama, puan, stok, fiyatlar ve yorumlar burada. Kaydet düğmesiyle telefon kaydedilenlere ekleniyor ya da çıkarılıyor.

**Kaydedilenler:** Kaydedilen telefonlar burada listeleniyor. Karta basınca detaya gidiliyor, işarete basınca listeden çıkıyor. Liste boşsa bunu söyleyen bir mesaj çıkıyor.

Ürünler ve Kaydedilenler alt sekmelerde. Ürün Detayı ayrı bir ekran olarak açılıyor. Kaydedilenler AsyncStorage'da tutulduğu için uygulama kapatılıp açılınca kaybolmuyor.

## Ödevdeki özel kurallar

- İndirimli fiyat, fiyat ve indirim yüzdesinden hesaplanıyor. Eski fiyat üstü çizili, yeni fiyat mavi ve büyük gösteriliyor.
- Stok 10'dan azsa "Son N ürün" rozeti çıkıyor. Stok 10 veya fazlaysa çıkmıyor.
- Veri yüklenirken dönen gösterge ve "Telefonlar yükleniyor…" yazısı görünüyor.
- İnternet yoksa ya da istek başarısız olursa Türkçe bir hata mesajı ve "Tekrar dene" düğmesi çıkıyor.
- Arama sonucu yoksa "Sonuç bulunamadı." yazıyor.

## Ekstralar

- Koyu ve açık tema var. Uygulama koyu temayla açılıyor, sağ üstteki yuvarlak düğmeyle değiştirilebiliyor. Seçilen tema da AsyncStorage'da saklanıyor.
- Yorumlar bölümünde ortalama puan, yıldız dağılımı ve yıldıza göre filtre var. Yorum yazanların adları gizleniyor (J\*\*\* S\*\*\* gibi).
- Logo ve uygulama ikonunu kendim tasarladım. Uygulama açılırken lacivert zemin üzerinde T logosu ve TEKNOVA yazısı görünüyor.

## Veri kaynağı

https://dummyjson.com/products/category/smartphones

Veriler her açılışta bu adresten çekiliyor, projede hazır bir ürün listesi yok.

## Çalıştırma

```bash
npm install
npx expo start
```

Telefonda Expo Go ile QR kod okutularak açılabiliyor.

## Ekran görüntüleri

<p>
  <img src="docs/screenshots/urunler.jpeg" alt="Ürünler" width="240" />
  <img src="docs/screenshots/detay.jpeg" alt="Ürün Detayı" width="240" />
  <img src="docs/screenshots/kaydedilenler.jpeg" alt="Kaydedilenler" width="240" />
</p>

## APK ve ekran kaydı

- APK: [Teknova v1.0.0](https://github.com/MZahidG/bsm447-odev-G221210060/releases/tag/v1.0.0)
- Ekran kaydı: [Videoyu izle](https://github.com/MZahidG/bsm447-odev-G221210060/releases/download/v1.0.0/video.mp4)

## Diğer belgeler

- [Geliştirme planı](docs/YOL_HARITASI.md)
- [Teslim kontrol listesi](docs/TESLIM.md)