Bu projedeki iOS/Android uygulaması "tik: Yapay Zekalı Planlayıcı" (bundle/paket: jamlabs.tik.app). Mağaza sayfaları yeniden düzenlendi; şimdi kod tarafında aşağıdakileri yap ve yeni sürüme hazırla. Önce projenin hangi teknolojiyle yazıldığını (native Swift, React Native, Flutter, Expo vb.) tespit et ve her adımı ona göre uygula.

1. iOS'ta Türkçe dil desteğini tanımla (ZORUNLU)
   App Store, uygulamanın desteklediği dili "İngilizce" olarak gösteriyor; oysa uygulama Türkçe. Sebep: binary'de Türkçe lokalizasyon tanımlı değil.
   - Xcode projesinde (project.pbxproj) knownRegions listesine "tr" ekle, development region'ı "tr" yap.
   - Info.plist'e CFBundleLocalizations dizisi ekle, içinde "tr" olsun. CFBundleDevelopmentRegion = tr.
   - Uygulamada gerçekten İngilizce arayüz yoksa "en"i listeye ekleme.
   - Expo kullanılıyorsa bunu app.json/app.config içinden (ios.infoPlist veya locales) yap ki prebuild'de kaybolmasın.

2. Uygulama içi puan isteği ekle
   - iOS'ta SKStoreReviewController / AppStore.requestReview, Android'de Google Play In-App Review API kullan (çapraz platformsa uygun kütüphane: in_app_review, expo-store-review, react-native-in-app-review vb.).
   - Kullanıcı 3. görevini tamamladığında tetikle. Aynı kullanıcıya en fazla 90 günde bir göster. Gösterildiğini yerel olarak kaydet.
   - Öncesinde "Uygulamayı beğendin mi?" gibi bir ara soru SORMA; Apple ve Google, olumsuz cevap verenleri mağazadan uzak tutan bu tür yönlendirmeyi yasaklıyor.

3. Sürümü yükselt
   - Sürüm numarasını 1.0.1'e (veya mevcut sürümün bir üstüne), build numarasını bir artır. iOS ve Android'de tutarlı olsun.

Bitince: yaptığın değişiklikleri dosya dosya özetle. Build alıp App Store Connect'e ve Play Console'a yükleme işini bana bırak.
