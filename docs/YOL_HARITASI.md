# 10 günlük geliştirme planı

Öğrenci: G221210060. Atama: K03-a, ek kural 5. Başlangıç hedefi: 30 Kasım 2026. Saat dilimi: Europe/Istanbul.

Her gün ilgili işi yap, kontrol et, sonra o günün gerçek tarihiyle commit ve push yap. Sadece commit atmak teslimi tamamlamaz; kodun ve demo çıktılarının çalışması gerekir. Bugünün ilk commit'i 30 Kasım'a yetişmezse takvim 1-10 Aralık'a kaydırılabilir; yeterli süre var.

| Gün | Tarih | Somut iş | Tamamlanma ölçütü | Örnek commit mesajı |
| --- | --- | --- | --- | --- |
| 1 | 30 Kasım | Atamayı çöz, kapsamı ve repo belgelerini oluştur | README, ekran tasarımı, takvim ve teslim listesi hazır | `docs: K03-a gereksinimleri ve 10 günlük plan hazırlandı` |
| 2 | 1 Aralık | Expo TypeScript projesi, Bottom Tab + Stack iskeleti | Telefon/emülatörde Liste ve Kaydedilenler açılır, Detay'a gidilir | `feat: Expo projesi ve sekme-stack navigasyonu kuruldu` |
| 3 | 2 Aralık | Telefon API'si, ürün tipi ve FlatList kartları | Canlı veride ad, thumbnail ve fiyat görünür; anahtar id | `feat: akıllı telefonlar API üzerinden listeleniyor` |
| 4 | 3 Aralık | Harf duyarsız arama ve boş sonuç ekranı | Aynı ad büyük/küçük harfle bulunur; sonuçsuz arama açıklanır | `feat: telefon araması ve boş sonuç durumu eklendi` |
| 5 | 4 Aralık | Detay ekranı ve route.params | Seçilen ürüne ait açıklama, marka, puan, stok, görseller, yorumlar görünür | `feat: ürün ayrıntıları navigasyon parametresiyle açılıyor` |
| 6 | 5 Aralık | İndirim hesabı ve stok rozeti | Örneğin 100 ve %15 için 85; stok 9'da rozet var, 10'da yok | `feat: indirimli fiyat ve düşük stok rozeti eklendi` |
| 7 | 6 Aralık | AsyncStorage ile kaydet/çıkar akışı | İki ekrandan aynı kayıt durumu; kapat-aç sonrası kayıt durur | `feat: kaydedilen telefonlar kalıcı olarak saklanıyor` |
| 8 | 7 Aralık | Ek kural 5 ve hata durumları | Yavaş ağda gösterge; kapalı ağda hata; ağ açılınca Tekrar dene çalışır | `fix: ağ hatası ve tekrar deneme akışı tamamlandı` |
| 9 | 8 Aralık | Özgün ikon, app.json, eas.json ve APK | expo-doctor kontrolü; preview APK üretilmiş ve kurulmuş | `build: CepVitrin kimliği ve Android preview yapılandırıldı` |
| 10 | 9 Aralık | Gerçek ekran görüntüleri, video ve README | 3 görüntü, çalışan APK linki, <=60 saniye video linki, teslim provası | `docs: ekran görüntüleri APK ve demo bağlantıları eklendi` |

## Her gün kapanış

```powershell
git status
git diff
# Yalnızca yaptığın işe ait dosyaları seç:
git add <dosyalar>
git commit -m "yaptığın işi açıklayan mesaj"
git push
```

Remote bağlanmadan `git push` çalışmaz. İlk yayımlamada `git push -u origin main` kullanılır. Otomatik boş commit veya tarih değiştirme yapılmaz. Aynı gün birden çok commit faydalı olabilir ama farklı gün şartını artırmaz.

## 10-15 Aralık: teslim payı

- 10-12 Aralık: cihazdaki hataları gider, gereksinim listesini baştan sona dene; gerekirse yeni gerçek commit'ler ekle.
- 13 Aralık: PDF Ek 3'teki 30 canlı değişiklik görevini 2,5 dakikalık denemelerle çalış. Deneme değişikliklerini ayrı dalda tut.
- 14 Aralık: ZIP'i oluştur, temiz klasöre aç ve kurulumunu dene; APK ve video bağlantılarını oturum kapalıyken kontrol et.
- 15 Aralık: OBİS yüklemesini son saate bırakma; gönderim durumunu doğrula.
- 24 Aralık: randevu saatinde cihaz, şarj aleti ve çalışan proje ile hazır ol. Bir commit'i ve kodunu açıklayabil.

## GitHub hedefi

Hesap: `MZahidG`. Depo: `bsm447-odev-G221210060`, görünürlük: public. Uzak depo oluşturulduktan sonra doğrulanmış bağlantı README'ye eklenir. Günlük işler kullanıcı tarafından yapılacak; bu belge zamanlanmış otomatik çalışma oluşturmaz.
