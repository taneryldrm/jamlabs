Bu projedeki uygulama "Spotter - Antrenör Bul" (paket: tr.spotter.app). Kişisel antrenörlerle öğrencileri buluşturuyor, gelir antrenör aboneliğinden geliyor. Mağaza sayfaları yeniden düzenlendi; şimdi kod tarafında aşağıdakileri yap. Önce projenin hangi teknolojiyle yazıldığını tespit et ve her adımı ona göre uygula. Not: iOS 1.0.1 şu an App Store incelemesinde. Mevcut build'e dokunma; bu değişiklikler bir sonraki sürüm için.

1. iOS'ta Türkçe dil desteğini tanımla (ZORUNLU)
   App Store, uygulamanın dilini "İngilizce" gösteriyor; oysa uygulama Türkçe.
   - Xcode projesinde knownRegions'a "tr" ekle, development region'ı "tr" yap.
   - Info.plist'e CFBundleLocalizations = ["tr"] ve CFBundleDevelopmentRegion = tr ekle.
   - Gerçek bir İngilizce arayüz yoksa "en"i listeye ekleme. Expo kullanılıyorsa app.json/app.config üzerinden yap.

2. Uygulama içi puan isteği ekle
   - iOS'ta SKStoreReviewController / AppStore.requestReview, Android'de Google Play In-App Review API.
   - Öğrenci için: ilk dersi iki taraflı onaylandıktan sonra. Antrenör için: 3. öğrencisini ekledikten ya da ilk programını gönderdikten sonra. En fazla 90 günde bir.
   - "Beğendin mi?" ara sorusu SORMA; mağaza kuralları bunu yasaklıyor.

3. Mağaza ekran görüntüleri için demo verisi
   - Mevcut görsellerde tek bir antrenör var, profil fotoğrafı yerine boş ikon duruyor, puan "Yeni" ve yorum sayısı 0. Bu, uygulamayı boş gösteriyor.
   - Sadece debug build'inde açılan bir demo veri modu ekle. 6-8 antrenör olsun: farklı branşlar (kuvvet, pilates, yoga, fonksiyonel, kilo verme), her birinin profil görseli, 4,6-4,9 arası puanı ve 12-60 arası yorumu olsun, yüz yüze ve online karışık. Ayrıca dolu bir antrenör paneli: 8-10 öğrenci, paketler, haftalık takvim.
   - Profil görselleri için gerçek kişilerin fotoğraflarını KULLANMA. Lisansı uygun stok görseller ya da illüstrasyon/avatar kullan.
   - Bu mod production build'e ve production veritabanına kesinlikle girmesin.

4. Sürümü yükselt
   - Sürüm ve build numarasını bir artır, iOS ve Android tutarlı olsun.

Bitince: değişiklikleri dosya dosya özetle ve demo modunun nasıl açıldığını yaz. Yükleme işini bana bırak.
