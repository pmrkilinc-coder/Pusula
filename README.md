# Pusula

Telefonda çalışan, açık kaynak yapay zeka asistanı.

- **Asıl model:** gpt-oss-120b (Groq'un ücretsiz katmanı üzerinden)
- **İnternetsiz yedek:** Qwen2.5 (telefonun tarayıcısında, [wllama](https://github.com/ngxson/wllama) ile çalışır)
- **Araç kullanan beyin:** gpt-oss-120b gerektiğinde araçları kendisi çağırır: görsele bakar, çizer, düzenler, hareketlendirir, kurgular, besteler
- **Görsel okuma:** Llama 4 (Groq), yedekli
- **Görsel düzenleme:** FLUX.2 (verdiğin görseli tarife göre değiştirir)
- **Görselden video:** Wan 2.2, olmazsa LTX-Video (görsele gerçek hareket verir)
- **Görsel çizme:** Z-Image Turbo, Qwen-Image, FLUX.2 (Hugging Face'teki ücretsiz alanlar)
- **Video:** gpt-oss-120b sahneleri planlar ve kurgular, her sahne ayrı çizilir, video telefonda müzikle birleştirilir
- **Müzik:** MusicGen, o olmazsa Pusula'nın kendi bestecisi (telefonda)
- **Gizli Kamera Tarayıcı:** Telefon kamerasıyla mercek/kızılötesi (IR) yansıması arar, şüpheli cismi gpt-oss-120b'ye inceletir, otel/Airbnb için fiziksel tarama rehberi verir (üstteki kamera-büyüteç simgesi)

**Adres:** https://pmrkilinc-coder.github.io/Pusula/

## Kullanım

1. Sayfayı iPhone'da Safari ile aç, Paylaş → **Ana Ekrana Ekle**.
2. [console.groq.com/keys](https://console.groq.com/keys) adresinden ücretsiz bir anahtar al ve Pusula'ya yapıştır.
3. İstersen internetsiz kullanım için yedek modeli indir.
4. Görsel, video ve müzik için Ayarlar'a ücretsiz bir Hugging Face anahtarı (Read) gir. Anahtarsız da çalışır ama günlük hak azdır.

Örnekler: "pencerede uyuyan turuncu bir kedi çiz", görsel ekleyip "bundan video yap" ya da "arka planı mavi yap", "denizde gün batımı videosu yap", "sakin bir piyano müziği üret". Sonra "müziği daha hızlı yap" gibi değişiklik isteyebilirsin.

### Gizli Kamera Tarayıcı

Üstteki kamera-büyüteç simgesine dokun. Üç sekme:

- **Mercek · IR:** Odayı karart, kamerayı tara. Küçük parlak noktalar kırmızı halkayla işaretlenir (olası mercek yansıması). “Ön/Arka” ile ön kameraya geçip karanlıkta kızılötesi noktaları ara, “Parlaklık +” ile ortaya çıkar. “Bu cismi yapay zekaya sor” ile şüpheli cismin fotoğrafını incelet.
- **Manyetik alan:** Gizli elektroniklerin mıknatısını arar (bu sensör iPhone Safari'de kapalıdır, o zaman uyarı verir).
- **Rehber & Ağ:** Otel/Airbnb için adım adım fiziksel tarama ve yapay zeka desteği.

> Dürüst sınır: Tarayıcı güvenliği nedeniyle web uygulaması ağdaki cihazları, MAC adreslerini ve portları **tarayamaz** (iPhone buna native uygulamalara bile izin vermez). Bu yüzden ağ kısmında, router'daki cihaz listesini yapay zekaya yorumlatırsın. Araç yardımcıdır, kesin kanıt değildir.

Anahtar ve sohbetler yalnızca kendi telefonunda saklanır.

---

Pamir Kılınç tarafından yapıldı.
