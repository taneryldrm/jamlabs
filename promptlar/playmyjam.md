Bu projedeki uygulama "PlayMyJam" (paket: com.playmyjam.app). Kafe ve barlarda müşterilerin şarkı istemesini sağlıyor, müşteriler jeton satın alıyor. Mağaza sayfaları yeniden düzenlendi; şimdi kod ve veri tarafında aşağıdakileri yap. Önce projenin yapısını (mobil uygulama, backend, veritabanı) tespit et.

1. Test mekanlarını gerçek kullanıcılardan gizle (ACİL)
   - Uygulamada ve mekan haritasında "test-1", "test-2" adlı mekanlar görünüyor. Bunlar yayındaki uygulamada gerçek kullanıcılara da görünüyor olabilir.
   - Mekanlar tablosuna/koleksiyonuna "is_test" (veya benzeri) bir alan ekle. Test mekanlarını işaretle. Mekan listesi, harita ve arama sorgularında production'da bunları filtrele. Geliştirme build'inde görünmeye devam etsinler.
   - Mekanları silme. Gerekiyorsa veritabanı değişikliğini migration olarak yaz ve çalıştırmadan önce bana göster.

2. Mağaza ekran görüntüleri için demo mekan
   - Sadece debug build'inde görünen, gerçekçi isimli 1-2 demo mekan ekle (örn. "Kadıköy Kahve Evi"). Sırada 6-8 şarkı olsun, tahmini bekleme süreleri farklı olsun (normal ~12 dk, öncelikli ~2 dk gibi).
   - Production'a kesinlikle girmesin.

3. Uygulama içi puan isteği ekle
   - iOS'ta SKStoreReviewController / AppStore.requestReview, Android'de Google Play In-App Review API.
   - Tetikleyici: kullanıcının eklediği şarkı ilk kez çalmaya başladığında. En fazla 90 günde bir.
   - "Beğendin mi?" ara sorusu SORMA; mağaza kuralları bunu yasaklıyor.

4. Sürümü yükselt
   - Sürüm ve build numarasını bir artır, iOS ve Android tutarlı olsun.

Bitince: değişiklikleri dosya dosya özetle, test mekanlarının nasıl işaretlendiğini ve demo modunun nasıl açıldığını yaz. Yükleme işini bana bırak.
