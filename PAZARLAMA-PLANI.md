# JamLabs Pazarlama Planı (90 gün)

Hazırlanma: 2026-11-25 · Dönem: Aralık 2026 – Şubat 2027
Bağlam: Bütçe yok, pazarlama tecrübesi az, ürün geliştirme güçlü. Hedef: bir uygulamayı satılabilir hale getirip satmak, gelirle diğerlerini büyütmek.

---

## 1. HubX'ten aldığımız 5 ders, JamLabs boyutunda

| HubX ne yapıyor | JamLabs versiyonu (bütçesiz) |
|---|---|
| Merkezde ortak büyüme altyapısı, stüdyolar onu kullanıyor | Tüm uygulamalara aynı analitik, aynı paywall altyapısı, aynı mağaza görseli şablonu, aynı video üretim akışı. Bir kez kur, her uygulamada kullan. |
| Reklam mesajı = uygulama içi ilk deneyim = paywall mesajı | Her uygulamanın **tek bir vaadi** olsun. Mağaza başlığı, ilk ekran görüntüsü, videolar, onboarding ve paywall aynı cümleyi söylesin. |
| Launch → Test → Kill → Scale | Her uygulamaya net bir **öldürme/büyütme eşiği** (bölüm 5). Tutmayan bakım moduna veya satışa gider, emek boşa gitmez. |
| Her karar veriyle | Haftalık 15 dakikalık metrik tablosu (bölüm 6). Veri yoksa karar yok. |
| Performans pazarlaması | Paramız yok, ama aynı mantık organikte de geçerli: çok sayıda kısa video üret, tutanı tekrarla. Para sadece **organik dönüşüm kanıtlandıktan sonra**, küçük testle. |

---

## 2. Odak: aynı anda en fazla 2 uygulama

| Uygulama | 90 günlük rol | Ana kanal | Haftalık emek |
|---|---|---|---|
| **Spotter** | Nakit + ilk gerçek gelir | Birebir satış (antrenörlere DM) | ~%40 |
| **basket** | Büyüme + satış adayı (global) | Ürün içi paylaşım + kısa video | ~%40 |
| finage | Pasif büyüme | ASO + ayda birkaç içerik | ~%10 |
| tik | Bakım | Sadece ASO düzeltmeleri | ~%5 |
| PlayMyJam | Bekletme | Yakın çevrede tek mekan pilotu varsa | ~%5 |
| Evcil hayvan asistanı | Karar bekliyor | Yapılırsa: koloni gönüllüleri (bkz. bölüm 4) | — |

Neden bu ikisi:
- **Spotter** antrenör başına aylık ₺799 alıyor. 10 antrenör yaklaşık ₺8.000/ay demek. Bütçesiz pazarlamada en hızlı paraya dönen yol birebir satış, Spotter buna en uygun uygulama.
- **basket** portföyde pazarlaması ürünün içinde olan tek uygulama ("skorumu geç" + paylaşılabilir video). Dil bağımlılığı yok, global pazara açılabiliyor. Satın alan firmalar böyle büyüme döngülerine değer veriyor.

---

## 3. Ortak altyapı ("hub"): 1. ve 2. hafta

Bir kez kurulur, tüm uygulamalar kullanır.

1. **Analitik:** Firebase Analytics veya PostHog (ikisinin de ücretsiz paketi var). Her uygulamada aynı 6 olay: `onboarding_bitti`, `ana_eylem` (uygulamanın asıl işi), `paywall_goruldu`, `deneme_basladi`, `abone_oldu`, `paylasti`.
2. **Abonelik altyapısı:** RevenueCat veya Adapty. İkisi de küçük gelirde ücretsiz. Paywall'ı uygulamayı güncellemeden değiştirip A/B testi yapabilmek için şart. Satış sırasında alıcıya doğrulanmış gelir verisi de buradan gösterilir.
3. **Kaynak takibi:** Her kanala ayrı link (UTM'li web linki veya App Store'daki "custom product page"). Hangi videonun indirme getirdiğini bilmeden "test, kill, scale" yapılamaz.
4. **Mağaza şablonu:** magaza-gorselleri/ içindeki HTML'den görsel üretme akışı zaten var. Her uygulama için 2 farklı ilk ekran görüntüsü hazırla. Play Console'daki "Mağaza girişi denemeleri" ile ücretsiz A/B testi yap.
5. **Video üretim hattı:** Ekran kaydı + metin kaplama + trend ses. Şablon: ilk 2 saniyede problem, ardından uygulamada çözüm, sonunda sonuç. CapCut şablonu bir kez hazırlanır, her uygulamada kullanılır.
6. **İnceleme isteme:** Kullanıcı ana eylemi 3. kez yaptığında yerel inceleme penceresini göster (iOS `SKStoreReviewController`, Android In-App Review). 0 yorumlu bir uygulama hiçbir kanalda dönüşmez.

---

## 4. Uygulama bazlı planlar

### 4.1 Spotter: önce arz tarafı (antrenör)

İki taraflı pazar yerlerinin kuralı: **önce tek bir şehirde/semtte arz.** Öğrenci reklamı, antrenör yokken boşa gider.

**Teklif ("Kurucu Antrenör"):**
- İlk 20 antrenöre **3 ay ücretsiz**, sonra ömür boyu %50 indirim (₺399/ay). Şu anki 3 günlük deneme bir antrenörün paneli kurup öğrencilerini taşıması için yetmez.
- Karşılığında: profilini tam doldurması, mevcut öğrencilerinden en az 3'ünü uygulamaya davet etmesi, 1 yorum.

**Kanal 1: Instagram DM (ana kanal)**
- Seçilen şehirde (öneri: İzmir veya İstanbul'da tek bir semt) `#personaltrainer #pt #online koçluk` + semt adıyla aranan antrenörler.
- Günde **20 kişiselleştirilmiş DM**. Hedef: haftada 100 DM → ~10 cevap → ~3 kayıt.
- DM şablonu (kişiselleştir, kopyala-yapıştır gibi durmasın):
  > Merhaba [isim], [son paylaşımına dair kısa bir yorum]. Antrenörler için Spotter diye bir uygulama yaptık: öğrenci, paket, takvim ve beslenme takibi tek yerde, ders ücretinden komisyon almıyoruz. [Semt]'te ilk 20 antrenöre 3 ay ücretsiz veriyoruz. 10 dakikalık bir görüntülü görüşmeyle kurulumu birlikte yapalım mı?
- Kurulumu **birlikte yap** (görüntülü görüşme). İlk 20 antrenörde tek başına bırakılan antrenör geri dönmez.

**Kanal 2: Salonlar**
- Bağımsız (zincir olmayan) 10 salona git. Salon sahibine "salonundaki serbest antrenörler için ücretsiz panel" teklifi. Bir salon = 3–8 antrenör.

**Kanal 3: Öğrenci tarafı (10+ antrenörden sonra)**
- Her antrenörün kendi profil linki ve QR'ı olsun. Antrenör kendi takipçilerini getirir. Öğrenci pazarlamasını antrenörler bizim yerimize yapar.
- Antrenörlerin hikâyelerinde paylaşacağı hazır görsel şablonu: "Benimle çalışmak için Spotter'dan rezervasyon yap".

**Ölçüt:** 30. günde 10 aktif antrenör, 90. günde 25 antrenör ve bunların en az 8'i ücretli.

### 4.2 basket: lansmandan önce başla

**Çıkıştan önce (yapım devam ederken):**
1. **Ürün içinde olması gerekenler (pazarlamanın %70'i burası):**
   - Otomatik **highlight klibi:** dikey 9:16, filigranlı, skor ve isabet haritası üstünde. Tek dokunuşla Reels/TikTok/Shorts'a paylaşım.
   - **Challenge linki:** "30 saniyede 14 isabet yaptım, geçebilir misin?" Linki açan kişiyi doğrudan o challenge'a götürsün (deep link).
   - Kapalı lig: arkadaş grubu, okul takımı, mahalle sahası.
2. **Bekleme listesi:** Tek sayfalık site (Vercel, ücretsiz) + e-posta formu. Hedef: lansmana kadar 300+ kişi.
3. **"Yaparken paylaş" içeriği:** Görüntü işleme çalışırken çekilen sahne videoları (atış, isabet algılama, kutu çizimi). Teknik demo videoları basketbol ve geliştirici topluluklarında iyi yayılıyor. X'te #buildinpublic, Reddit'te r/Basketball, r/BasketballTips, r/computervision.

**Lansman:**
- İngilizce + Türkçe, global yayın.
- Önce TestFlight beta ile 30–50 kişi (bekleme listesinden). İlk yorumlar ve highlight klipleri buradan gelir.
- Product Hunt lansmanı (teknoloji hikâyesi güçlü).

**Sürekli kanal: kısa video (haftada 5 video)**
- Formatlar: "Uygulamanın istatistiğine göre 1 haftada atış yüzdemi %31'den %44'e çıkardım", "Rastgele insanlara sahada challenge", "AI benim atışımı nasıl görüyor", trick shot ve fail derlemeleri.
- Kendin çekemiyorsan: yerel streetball oyuncuları ve lise/üniversite takımlarına ücretsiz premium + videolarında görünme teklifi (UGC).
- Mikro basketbol içerik üreticileri (5–50 bin takipçi): ücretsiz premium + kendi adlarına bir challenge.

**Ölçüt:** Kullanıcı başına paylaşım oranı (hedef: aktif kullanıcıların ≥%10'u ilk haftada en az 1 klip paylaşsın), K-faktörü, 7. gün tutma oranı (≥%20).

### 4.3 finage: pasif büyüme

- ASO düzeltmeleri (apps/finage.md'deki yapılacaklar): kısa açıklamaya "bütçe" ve "harcama takibi", sesle kayıt öne.
- İçerik açısı: enflasyon ve "maaşın nereye gitti" konusu. Ayda 4 kısa video: "Sesle harcama kaydettim, AI kategorilere ayırdı", "Bu ay hangi aboneliklere zam geldi".
- Topluluk: Ekşi Sözlük'teki bütçe ve birikim başlıkları, Reddit r/Turkey ve r/KGBTR'deki bütçe konuları. Reklam gibi değil, "yapan kişi" olarak, değer katarak.

### 4.4 tik ve PlayMyJam

- **tik:** App Store'a Türkçe lokalizasyon, aranabilir alt başlık, açıklamanın ilk satırını düzelt. Başka emek yok.
- **PlayMyJam:** Yalnızca tanıdık bir mekan varsa tek mekanla pilot (ücretsiz). Bir mekanda gerçek kullanımla bir vaka videosu çek. Bu video satış için de değerli. Mekan yoksa bekletmeye devam.

### 4.5 Evcil hayvan asistanı (yapılırsa)

Pazarlaması ürünün içine gömülebilen ikinci uygulama:
- **Koloni modu = topluluk kanalı.** Sokak hayvanı gönüllü grupları (Instagram, WhatsApp, Facebook) zaten organize. Bir mahalle grubunun tamamı birlikte katılır.
- **Veteriner PDF özeti** klinikte uygulamanın adını duyurur. 5 veteriner kliniğine "hasta sahiplerine önerin" kartı.
- Mağaza metninde rakiplerin zaaflarını öne koy: hesapsız, internetsiz, birden fazla hayvan ücretsiz.

---

## 5. Test → Kill → Scale kuralları

Her uygulama için 60 günlük pencere. Sonunda bir karar verilir:

| Sonuç | Eşik (öneri) | Karar |
|---|---|---|
| **Büyüt** | Günlük ≥20 organik indirme **ve** 7. gün tutma ≥%20 **veya** düzenli ödeme yapan kullanıcılar | Emeği artır, küçük ücretli test (bölüm 7) |
| **İyileştir** | İndirme var ama tutma veya dönüşüm düşük | 1 ürün iterasyonu (onboarding, paywall), 30 gün daha |
| **Öldür / sat** | Günlük <5 indirme ve hiçbir kanal tutmadı | Bakım moduna al, Flippa/Approck'a listele veya kodu yeni uygulamada kullan |

Kanal düzeyinde de aynı kural geçerli: bir video formatı 5 denemede tutmadıysa bırak, tutanı 10 varyasyonla tekrarla.

---

## 6. Haftalık ritim

| Gün | İş | Süre |
|---|---|---|
| Pazartesi | Metrik tablosu (aşağıda) + haftanın 1 deneyini seç | 30 dk |
| Her gün | Spotter: 20 DM / takip | 45 dk |
| Salı & Perşembe | Video çekimi (toplu: 3–5 video tek oturumda) | 2 sa |
| Hafta içi | Video paylaşımı (basket 5, finage 1) | 15 dk/gün |
| Cuma | ASO/paywall değişikliği veya mağaza A/B testi | 1 sa |

**Haftalık metrik tablosu** (her uygulama için, apps/<uygulama>.md içinde):

| Hafta | Mağaza görüntülenme | İndirme | Dönüşüm % | 7. gün tutma | Deneme | Ücretli | Gelir | En iyi kanal |
|---|---|---|---|---|---|---|---|---|

---

## 7. Para ne zaman harcanır?

Organik kanıt gelmeden harcama yok. Sıra şöyle:
1. **Spotter'dan ilk gelir** (hedef: ₺5–10 bin/ay).
2. Bu gelirin bir kısmıyla **Apple Search Ads** testi. Türkiye'de tıklama maliyeti düşük, niyetli aramadan geldiği için dönüşüm iyi. Başlangıç: günlük küçük bütçe, sadece marka dışı tam eşleşen 5–10 anahtar kelime ("antrenör bul", "basketbol antrenman" vb.).
3. Meta/TikTok reklamları ancak organikte **kanıtlanmış** bir video formatı varsa. O videoyu reklam olarak kullan.

---

## 8. Satışa hazırlık (baştan itibaren)

Alıcılar (Codeway, MWM, Approck, Flippa…) şunlara bakıyor. Satılmak istenen her uygulamada **ilk günden** kaydı tutulmalı:
- RevenueCat/Adapty'den doğrulanmış MRR ve abone sayısı
- Aylık indirme trendi ve kanal dağılımı (organik oranı yüksekse değer artar)
- D1 / D7 / D30 tutma oranları
- Deneme → ücretli dönüşüm oranı
- Kullanıcı başı gelir

Fiyat referansı: aylık kârın 12–36 katı (bkz. uygulama-satin-alan-firmalar.md). 3–6 aylık temiz veri, verisiz bir uygulamaya göre çok daha iyi teklif getirir.

---

## 9. 90 günlük takvim

| Hafta | Spotter | basket | Ortak / diğer |
|---|---|---|---|
| 1–2 | Kurucu Antrenör teklifi, DM şablonu, şehir/semt seçimi, ilk 100 DM | Highlight klibi + challenge linki ürün planına | Analitik + RevenueCat/Adapty + inceleme isteme tüm uygulamalara. tik/finage ASO. |
| 3–4 | İlk 10 antrenör, birlikte kurulum. 3 salon ziyareti. | Bekleme listesi sitesi, ilk 5 teknik demo videosu | Mağaza A/B testleri başlar |
| 5–6 | Antrenör profil linki/QR + paylaşım şablonu | Kısa video ritmi başlar (haftada 5) | finage aylık içerik |
| 7–8 | 20 antrenör hedefi, ilk öğrenci rezervasyonları | TestFlight beta (30–50 kişi) | **60. gün kararı:** tik, finage |
| 9–10 | Kurucu Antrenörlerden geri bildirim, ücretliye geçiş planı | Lansman: App Store + Play, global | |
| 11–12 | Ücretli antrenör sayısı, ilk Apple Search Ads testi (gelir varsa) | Product Hunt, mikro içerik üreticileri, UGC | **90. gün değerlendirmesi** + sonraki dönem planı |

---

## 10. 90. gün başarı tanımı

- Spotter: 25 antrenör, ≥8 ücretli, ilk düzenli aylık gelir
- basket: lansman tamam, ≥1.000 indirme, ≥%10 paylaşım oranı, 7. gün tutma ≥%20
- Tüm canlı uygulamalarda analitik ve abonelik verisi akıyor (satış için hazır)
- Her uygulama için verilmiş net bir karar: büyüt / iyileştir / sat
