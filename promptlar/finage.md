Bu projedeki uygulama "Finage: Gelir Gider Takibi" (paket: com.finage.app). Mağaza sayfaları yeniden düzenlendi; şimdi kod tarafında aşağıdakileri yap ve bir sonraki sürüme hazırla. Önce projenin hangi teknolojiyle yazıldığını (native, React Native, Flutter, Expo vb.) tespit et ve her adımı ona göre uygula. Not: iOS 1.0 şu an App Store incelemesinde. Mevcut build'e dokunma; bu değişiklikler bir sonraki sürüm için.

1. iOS'ta Türkçe dil desteğini kontrol et
   - Info.plist'te CFBundleLocalizations ve CFBundleDevelopmentRegion, Xcode projesinde knownRegions içinde "tr" var mı bak. Yoksa ekle, development region'ı "tr" yap. (Kardeş uygulamalarımızda bu eksik olduğu için App Store dili "İngilizce" gösterdi.)
   - Expo kullanılıyorsa app.json/app.config üzerinden yap.

2. Uygulama içi puan isteği ekle
   - iOS'ta SKStoreReviewController / AppStore.requestReview, Android'de Google Play In-App Review API kullan (çapraz platformsa uygun kütüphane).
   - Tetikleyici: kullanıcı 10. kaydını girdiğinde ya da ilk haftalık koç özetini gördüğünde (hangisi önce gelirse). En fazla 90 günde bir göster.
   - Öncesinde "Beğendin mi?" ara sorusu SORMA; mağaza kuralları bunu yasaklıyor.

3. Mağaza ekran görüntüleri için demo verisi
   - Mevcut mağaza görsellerindeki rapor ekranında "Net −12.473 ₺" görünüyor. Tasarruf uygulamasının vitrininde eksi bakiye kötü bir mesaj veriyor.
   - Sadece debug/geliştirme build'inde açılan bir demo veri modu ekle (ör. gizli ayar ya da launch argümanı). Bu mod 6 aylık gerçekçi veriyle doldursun: aylık gelir 45.000 ₺ civarı, gider 32.000-38.000 ₺ arası (net artıda), 8-10 kategori, her kategoride birden çok işlem, 1-2 abonelik, 1 taksit, 1 birikim hedefi (örn. "Tatil", %40 dolu).
   - Bu mod production build'e kesinlikle girmesin.

4. Sürümü yükselt
   - Sürüm numarasını ve build numarasını bir artır. iOS ve Android'de tutarlı olsun.

Bitince: değişiklikleri dosya dosya özetle ve demo modunun nasıl açıldığını yaz. Yükleme işini bana bırak.
