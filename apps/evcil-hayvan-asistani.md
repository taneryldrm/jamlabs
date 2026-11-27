# Evcil Hayvan Bakım Asistanı (çalışma adı) — Fikir

**Durum (2026-11-25):** Fikir aşamasında. Rakip araştırması yapıldı, karar verilmedi.

## Temel bilgiler
- **Ne yapar:** Kedi ve köpek sahipleri için yapay zekalı bakım, sağlık ve harcama asistanı. tik/finage kalıbında: sesle veya fotoğrafla giriş, verileri yapay zeka düzenler, asistan sohbeti, haftalık özet.
- **Hedef kitle:** Kedi ve köpek sahipleri, sokak hayvanı besleyen gönüllüler
- **Dil / bölge:** Önce Türkçe/Türkiye (sonra İngilizce düşünülebilir)
- **Gelir modeli:** Freemium + abonelik. Fiyat önerisi: aylık ~₺40–60, yıllık ~₺300 (tik bandı)
- **Ücretsiz:** Sınırsız hayvan, temel takip, hatırlatıcılar, acil durum yönlendirmesi, sınırlı yapay zeka (yorum analizine göre ikinci hayvanı ücretli yapmak en büyük şikâyet)
- **Premium:** Sınırsız sesli kayıt ve belge okuma, asistan, PDF rapor, kronik hastalık takibi, aile ve gönüllü paylaşımı
- **Ömür boyu satın alma:** Abonelik istemeyenler için tek seferlik seçenek
- **Tahmini süre:** İlk sürüm 2–3 hafta (altyapının çoğu finage'dan)

## Özellikler

### Temel (her rakipte var, olmazsa olmaz)
- Birden fazla hayvan için profil
- Aşı ve parazit takvimi, hatırlatıcılar
- Kilo grafiği
- Veteriner ziyaretleri, belge/tahlil/röntgen arşivi

### Yapay zeka ile fark yaratanlar
1. **Sesle günlük:** "Yarım kap yedi, bir kere kustu, 120 liraya mama aldım" → beslenme, sağlık ve harcama olarak ayrılıp kaydedilir (finage'ın sesli kaydı)
2. **Fiş ve karne okuma:** Aşı karnesi ya da veteriner fişinin fotoğrafından aşılar, tarihler ve tutar otomatik girilir, sonraki doz planlanır
3. **"Veterinere gitmeli miyim?" asistanı:** Belirti ve hayvanın geçmişine bakarak "acil / 1–2 gün izle / normal" yönlendirmesi yapar. Teşhis ve ilaç dozu yok, açık uyarı metni var.
4. **Veteriner özeti:** Muayeneden önce son iki haftanın kayıtlarından tek sayfalık özet çıkarır
5. **Haftalık bakım özeti:** "Su tüketimi düştü, kilo stabil, parazit ilacına 5 gün kaldı" (finage'ın haftalık koç özeti)

### Türkiye'ye özel
- **Mama ve harcama takibi:** Aylık pet harcaması, mama zammı takibi, ucuz eşdeğer mama önerisi (enflasyon açısı)
- **Resmi yükümlülük hatırlatmaları:** PETVET kaydı, mikroçip, kuduz aşısı (güncel kurallar yapmadan önce doğrulanacak)
- **Sokak hayvanı koloni modu (ana fark):** Gönüllü, mahalledeki kedileri fotoğrafla tanımlar. Hangisinin kısırlaştırıldığını, aşılandığını, beslendiğini takip eder ve diğer gönüllülerle paylaşır. Ne yerli ne global rakiplerde görüldü.

## Rakipler (araştırma: 2026-11-25)

### Türkçe
| Uygulama | Durum | Yapay zeka | Not |
|---|---|---|---|
| [EvcilKarnem](https://apps.apple.com/tr/app/evcilkarnem-pet-care/id6743106730) | App Store: 7 puan, ort. 4.1 | Yeni asistan eklemiş | Ücretsiz, reklamlı. Aşı, parazit, kilo, PDF |
| [Tüylüm](https://apps.apple.com/app/id6821979295) | Kasım 2026'da çıkmış, puan yok | Yok ("teşhis koymaz") | Plus: aylık $4.99, yıllık $34.99. Veteriner PDF'i, aile paylaşımı |
| [Pati Kulübü](https://patikulubu.app/) | Yeni | Yok | Hatırlatıcı, harita, kayıp ilanları, topluluk için premium |
| [Petvimo](https://play.google.com/store/apps/details?id=com.petvimo) | Play | ? | Türkçe sayfa. İndirme sayısı okunamadı |
| [Doti](https://play.google.com/store/apps/details?id=com.doti.app) | Play | ? | Türkçe sayfa. İndirme sayısı okunamadı |
| [Petsita](https://petsita.com/) | Henüz yayında değil | Yok | Petsita Teknoloji A.Ş., muhtemelen yatırımlı |
| [Petinoks](https://petinoks.app/) | Asıl işi pet taksi/hizmet | Yok | Uygulama yan ürün |

### Google Play indirme sayıları (2026-11-25)
Play'de 5 Türkçe aramayla ("kedi aşı takibi", "köpek aşı takvimi", "evcil hayvan sağlık takibi", "veteriner hatırlatma", "pet bakım asistanı") çıkan uygulamalar. İndirme sayıları dünya geneli içindir, sadece Türkiye değil.

| Uygulama | İndirme | Puan / yorum | Son güncelleme | Not |
|---|---|---|---|---|
| Evcil Hayvan Bakımı Dog Cat (Nova Pet Health) | **100 B+** | 4,6 / 6,54 B | 24 Kas 2026 | **Lider.** Global uygulama, Türkçe metni makine çevirisi gibi. Aşı, diyet, kilo, belirti, ilaç ajandası, galeri. Ücretsiz + uygulama içi satın alma. Yapay zeka vurgusu yok. |
| Pet Sağlık Takibi / EvcilKarnem (Tutkal Vadisi) | **10 B+** | 4,4 / 141 | 30 Haz 2026 | En büyük yerli rakip. Aşı, sağlık kaydı, kilo, ilaç, çoklu hayvan. Yapay zeka yok (Play'de). |
| PetNoter | 10 B+ | — | 23 Kas 2026 | Global, yapay zekalı |
| PetVitality | 10 B+ | — | 23 Eyl 2026 | Global |
| DogNote | 10 B+ | — | 15 Kas 2026 | Global günlük |
| Pet Health Tracker: Pet Care | 5 B+ | — | 5 Eki 2026 | Global, yapay zeka bahsi var |
| Evcil Hayvan Ajanda & Uyarı | 5 B+ | — | 3 Eki 2026 | Ücretsiz |
| Petvimo | 1 B+ | 1,2 / 8 | 8 Kas 2026 | Puanı çok düşük |
| PetNid | 1 B+ | — | 21 Kas 2026 | Yapay zekalı |
| CanlıDostum | 500+ | 5,0 / 7 | 17 Eki 2026 | Yerli, yapay zeka bahsi var |
| PawCare, PetCare (lamprof) | 500+ | — | Kas 2026 | Ücretsiz |
| PawPal: Köpek Kedi Bakım AI | 100+ | 4,5 / 15 | 17 Kas 2026 | Yerli, adında "AI" |
| Tasma, Pet Takip, MyPetHealth, Pawly | 100+ | — | Kas 2026 | Yeni çıkmış küçük uygulamalar |
| Pati Kulübü | 50+ | — | 12 Kas 2026 | |
| Tüylüm, Pelo, CanisCare, ClawMate | 10+ | — | — | |
| Doti, Patiler, PetinGO, Pet Aşı Takvimi | 1–5+ | — | — | |

(Aynı aramalarda çıkan Petme bakıcı bulma uygulamasıdır, 10 B+. PetBacker da pansiyon/bakıcı uygulamasıdır, 1 Mn+. İkisi de doğrudan rakip değil.)

**Play sonucu:**
- Kategoride tek ciddi oyuncu var: DogCat (100 B+, 6,5 B yorum). Global bir uygulama, Türkçesi makine çevirisi, yapay zeka özelliği yok.
- Yerli tarafta tek kayda değer uygulama EvcilKarnem (10 B+).
- Geri kalan 20'den fazla uygulama 2026'da çıkmış ve 1.000'in altında indirmesi var. Kategoriye çok sayıda bağımsız geliştirici giriyor ama hiçbiri tutunamamış.
- Adında veya açıklamasında "AI" geçen yerli uygulamalar (PawPal, CanlıDostum, Pet Takip) henüz 100–500 indirmede.

### Global (yapay zekalı, Türkçe değil)
[PetNoter](https://petnoter.com/), [MaunaPet](https://maunapets.com/blog/best-pet-health-apps-2026), [PetNexa](https://petnexa.app/blog/best-pet-health-apps-guide-2026), [Dexter](https://houseofdexter.com/app), [Pet Care AI](https://pet-care.ai/). Hepsinde benzer özellikler var: sağlık kaydı, aşı hatırlatma, "AI veteriner", belge fotoğrafından bilgi okuma.

### Çıkarım
- Rakip çok, ama DogCat (global, 100 B+) ve EvcilKarnem (yerli, 10 B+) dışında hepsi küçük. Türkçeye özel ve yapay zekalı güçlü bir oyuncu yok.
- 2026'da 20'den fazla yeni uygulama çıkmış ve tutunamamış. Sadece takip özelliğiyle girmek işe yaramıyor, net bir fark şart.
- Aşı hatırlatma ve sağlık karnesi artık sıradan bir özellik.
- Türkçe rakiplerde ciddi bir yapay zeka yok.
- Farkımız: sesli kayıt + harcama/mama takibi + koloni modu.

## Kullanıcı yorumları analizi (2026-11-25)
Google Play'den ~530 yorum: DogCat (TR + EN, ~360), EvcilKarnem (40), Petvimo (8), PetNoter (44), PetVitality (19), DogNote (58). Türkçe yorum az, çoğu DogCat'in İngilizce yorumları.

### En sık şikâyetler (yapmamamız gerekenler)
1. **İkinci hayvan ücretli:** En sık şikâyet. DogNote, PetVitality, PetNoter, EvcilKarnem ("2. çocuk için premiuma yönlendirmesi üzücü"), DogCat (birden fazla hayvanın takvimi). Pek çok kullanıcı bu yüzden uygulamayı siliyor.
2. **Zorunlu hesap, giriş hataları, veri kaybı:** "Denemeden önce hesap istiyor, sildim", "giriş yapamıyorum", "profillerim gitti", "tüm bilgileri yazmışım şimdi açılmıyor".
3. **İnternetsiz çalışmıyor:** "Kampta veya teknede acil durumda veteriner bilgisine ulaşamıyorum."
4. **Bozuk hatırlatıcılar:** Bildirim gelmiyor ya da aynı bildirim 60 kez geliyor. Bildirimden "yapıldı" işaretlenemiyor, vaktinden önce tamamlanamıyor. "2 ayda bir", "3 ayda bir" gibi seçenekler yok. Gece de çalıyor.
5. **Çok fazla dokunuş:** "Bir şey kaydetmek için 4 menüye girmem gerekiyor."
6. **Abonelik yorgunluğu:** Birçok kullanıcı tek seferlik ödeme istiyor ("reklamsız sürüme bir kerelik $5–10 öderim"). EvcilKarnem'de aboneliğe rağmen reklam çıkıyor.
7. **Gereksiz yapay zeka:** DogCat'in yapay zeka ile görsel/avatar özelliği çok sayıda 1–3 yıldızlı yoruma yol açmış ("AI slop", "kapatamıyorum").
8. **Acil durumda soru limiti:** Petvimo'nun "AI veteriner"i 1–3 sorudan sonra ₺449 istiyor. "Kuşum ölecek gibi, bana para ver diyor" gibi öfkeli yorumlar var. Puanı 1,2.
9. **Belge yükleme ücretli:** Belge yükleme ve PDF çıktısı çoğu uygulamada ücretli. Bunlar en çok istenen özelliklerden.

### En sık istenen özellikler
**Takvim ve hatırlatma**
- Tüm hayvanların yaklaşan işleri tek ekranda, tarihe göre sıralı, geri sayımlı ("sıradaki ne?")
- Yaşa göre otomatik aşı takvimi ve gün/hafta/ay olarak yaş hesabı (EvcilKarnem'de iki Türkçe yorumda istenmiş)
- İş yapılana kadar her gün hatırlatma, bildirimden tek dokunuşla "yapıldı"
- Esnek tekrar: 2 ayda bir, 3 ayda bir, belirli saatlerde
- Bakım hatırlatıcıları: tırnak, diş, tüy, kum kabı, su pınarı filtresi

**Beslenme**
- Mama türü (yaş/kuru) ve gram olarak porsiyon kaydı, haftalık grafik
- **"Maman ne zaman bitecek?":** Mama stoğunu takip edip bitmeden bir hafta önce uyarır
- Irk, yaş ve kiloya göre günlük mama miktarı hesabı

**Sağlık**
- Belirti trend grafikleri: kusma, tüy yumağı, tuvalet sayısı (ör. idrar yolu hastalığı)
- **Kronik hastalık takibi:** diyabet (insülin dozu, şeker), epilepsi nöbetleri, böbrek yetmezliği, kalp. Bu kullanıcılar en sadık ve en çok ödeme yapan grup ("onsuz kaybolurdum").
- Tahlil sonuçları, vital değerler (nabız, ateş) ve normal aralıkla karşılaştırma
- Yavru büyüme eğrisi: gram hassasiyetinde, tahmini yetişkin kilosu, ideal kiloyla karşılaştırma
- Kızgınlık döngüsü takibi
- Kendinizi ve hayvanla birlikte tartıp aradaki farkı hesaplama (beğenilen bir özellik)

**Belge ve paylaşım**
- Veteriner belgesi, taburcu notu, reçete ve PDF yükleme, metin tarama (OCR açıkça istenmiş)
- Veterinere PDF rapor gönderme. En çok övülen özelliklerden ("acil serviste ilaç listesini anında gösterdim").
- Eş, aile ve bakıcıyla ortak kullanım
- **Sahiplendirme aktarımı:** Geçici bakımcılar (foster) hayvanın dosyasını yeni sahibine aktarmak istiyor. Yorumlarda çok sayıda foster ve barınak gönüllüsü var.
- Tek işlemi birden fazla hayvana uygulama (aynı mama, aynı aşı)

**Diğer**
- Acil durum kartı: veteriner, sigorta ve mikroçip numarası, internetsiz erişilebilir
- Aylık fotoğraf albümü (çok seviliyor)
- Ölen hayvan için hassas bir "anı" modu (silmeden arşivleme)
- Koyu tema, kg/gram birim seçimi
- iOS sürümü (EvcilKarnem kullanıcıları soruyor, uygulamanın iOS sürümü yok)

### Ürüne çıkarımlar
1. **Hesapsız, internetsiz, veri cihazda.** tik ve finage zaten böyle. Rakiplerin en büyük zaafı bu, mağaza metninde en öne konmalı.
2. **Birden fazla hayvan ücretsiz.** Ücret özelliklere konmalı, hayvan sayısına değil.
3. **Yapay zeka sadece işe yarayan yerde:** sesle kayıt (dokunuş sorununu çözer), belge okuma (OCR açıkça isteniyor), trend analizi. Yapay zeka görsel veya avatar olmamalı.
4. **Acil durum asla ücret duvarına takılmamalı.** "Veterinere gitmeli miyim?" yönlendirmesi ücretsiz kalmalı.
5. **Tek seferlik ömür boyu satın alma seçeneği** abonelikle birlikte sunulmalı.
6. **Premium'un asıl kitlesi:** kronik hasta hayvan sahipleri (diyabet, böbrek, epilepsi) ve foster/barınak gönüllüleri. Bu, sokak hayvanı koloni moduyla doğrudan örtüşüyor.
7. **Bildirimler kusursuz olmalı:** Bu kategorideki en temel iş bu ve rakiplerin çoğu bunu beceremiyor.

## Pazar
- Pet pazarı: 2024'te ~41 milyar TL, 2025'te ~70 milyar TL (sektör kaynakları, bağımsız doğrulama yok)
- Hanelerin ~%14'ünde kedi, ~%5'inde köpek var. Mama satışlarının ~%65'i kedi maması.
- PETVET'te resmi kayıtlı ~2,5 milyon kedi ve köpek (2025)
- ~8 milyon sokak hayvanı, ~%75'i kedi (2024)

## Riskler
- **Sağlık iddiaları:** App Store sağlık iddialarında katı. Teşhis ve doz önerilmemeli, sadece yönlendirme.
- **Petsita:** Çıkınca reklam bütçesiyle gelebilir
- **Kategori kalabalık:** Fark net anlatılmazsa "bir pet takipçisi daha" olarak kalır

## Pazarlama fikirleri
- Instagram ve TikTok'taki sokak kedisi içerik hesapları ve gönüllü grupları (koloni modu üzerinden)
- ASO: "kedi aşı takvimi", "köpek aşı takibi", "veteriner hatırlatma", "mama harcama"
- Veteriner klinikleri: veteriner özeti PDF'i klinikte uygulamanın adını duyurur

## Yapılacaklar
- [x] Play'deki rakiplerin indirme sayılarını kontrol et (2026-11-25)
- [x] Rakip yorumlarını incele (2026-11-25, ~530 yorum)
- [ ] PETVET, mikroçip ve kuduz aşısı kurallarını doğrula
- [ ] Uygulama adı ve anahtar kelime araştırması
- [ ] Yapılıp yapılmayacağına karar ver

## Kaynaklar
- [Ekonomim – Kedi-köpek mamasında sessiz devrim](https://www.ekonomim.com/kose-yazisi/kedi-kopek-mamasinda-sessiz-devrim/900025)
- [DergiPark makalesi](https://dergipark.org.tr/tr/download/article-file/4187745)
- [Global Pet Industry – Türkiye](https://globalpetindustry.com/news/topic/turkey/)
- [PetNoter karşılaştırması](https://petnoter.com/best-pet-care-apps/)
