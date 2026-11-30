# Teslim ve doğrulama listesi

Kaynak: BSM447_Donem_Odevi.pdf, sayfa 1-2, 5, 7 ve 17-18. Kaynak PDF kişisel yerel dosya olarak tutulur; depoya yüklenmez.

## Uygulama

- [ ] Expo projesi ve telefondaki Expo Go sürümü uyumlu.
- [ ] React Navigation Bottom Tab + Stack çalışıyor.
- [ ] Gerçek smartphones API isteği var; gömülü katalog JSON'u yok.
- [ ] FlatList, benzersiz id anahtarı ve harf duyarsız arama var.
- [ ] Liste: title, thumbnail, price.
- [ ] Detay: description, brand, rating, stock, images, reviews.
- [ ] Seçili ürün route.params ile geliyor.
- [ ] İndirim hesabı doğru; eski fiyat çizili, yeni fiyat vurgulu.
- [ ] stock < 10 ise Son N ürün rozeti var; 10 için yok.
- [ ] Kaydet/çıkar çalışıyor; yeniden açılışta kayıt korunuyor.
- [ ] Loading göstergesi, hata mesajı ve Tekrar dene çalışıyor.
- [ ] Uygulama adı ve özgün ikon app.json'a işlendi.

## Cihazda elle kontrol

1. Normal ağda aç: gösterge ardından telefonlar görünsün.
2. Aynı adı farklı harf boyutlarıyla ara; olmayan aramada boş sonuç görünsün.
3. Karttan detay aç, listeden seçilen telefonla eşleşsin.
4. İndirim formülünü örnek fiyatla hesapla; stok sınırını 9 ve 10 için kontrol et.
5. Kaydet, sekmeye geç, detayı yeniden aç; kaydı kaldır ve tekrar ekle.
6. Uygulamayı tamamen kapat ve yeniden aç; kayıt durmalı.
7. Uygulamayı internet kapalıyken yeniden aç: çökmeden hata ve Tekrar dene görünmeli.
8. İnterneti aç, Tekrar dene'ye bas: katalog gelsin.
9. Kaydedilenler boşken ve doluyken her iki akışı dene.
10. `npx expo-doctor` çalıştır; sonuçtaki sorunları çöz. APK'yı ayrıca kurup aynı akışı dene.

## GitHub ve README

- [ ] `bsm447-odev-G221210060` public olarak açıldı.
- [ ] En az 10 anlamlı commit en az 10 farklı gerçek günde (5 Kasım-15 Aralık).
- [ ] Commit'ler uzak depoya push edildi; tarihleri değiştirilmedi.
- [ ] Öğrenci no, K03-a, ek kural 5 ve kullanılan kalıcı veri yöntemi README'de doğru.
- [ ] Üç gerçek ekran görüntüsü README içinde görüntüleniyor.
- [ ] APK Release bağlantısı erişilebilir.
- [ ] <=1 dakikalık ekran kaydı bağlantısı erişilebilir, üç ekranı gösteriyor.
- [ ] README'deki planlanan/henüz yapılmadı ifadeleri gerçek sonuçlarla güncellendi.
- [ ] node_modules, .expo, kimlik bilgileri ve anahtarlar depoya girmedi.

## APK ve ZIP

- [ ] eas.json `preview` profili Android APK üretecek şekilde ayarlandı.
- [ ] `eas build -p android --profile preview` tamamlandı.
- [ ] APK telefon veya emülatöre kurulup açıldı.
- [ ] ZIP yalnızca teslim edilecek projeyi içeriyor; node_modules ve .expo yok. .git, geçici dosyalar ve kimlik bilgileri de dışarıda.
- [ ] Dosya adı `G221210060_BSM447.zip`.
- [ ] ZIP ayrı temiz klasöre açılıp bağımlılık kurulumu/başlatma denendi.
- [ ] 15 Aralık 2026 23.59'dan önce OBİS'e yüklendi; gönderim doğrulandı.

## 24 Aralık 2026 kontrolü

- [ ] Kesin randevu saati OBİS'ten kontrol edildi.
- [ ] Telefon/emülatör, çalışan proje, bilgisayar ve şarj aleti hazır.
- [ ] `npx expo start` çalışıyor; gerekirse `--tunnel` denendi.
- [ ] 5 dakikalık tur ve bir commit'in kodunu açıklama provası yapıldı.
- [ ] PDF Ek 3'teki 30 değişiklik görevi, 2,5 dakika sınırıyla önceden çalışıldı.
