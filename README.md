# Pusula

Telefonda çalışan, açık kaynak yapay zeka asistanı.

- **Asıl model:** gpt-oss-120b (Groq'un ücretsiz katmanı üzerinden)
- **İnternetsiz yedek:** Qwen2.5 (telefonun tarayıcısında, [wllama](https://github.com/ngxson/wllama) ile çalışır)
- **Görsel okuma:** Qwen 3.8 (Groq)
- **Görsel çizme:** Z-Image Turbo, Qwen-Image, FLUX.2 (Hugging Face'teki ücretsiz alanlar)
- **Video:** gpt-oss-120b sahneleri planlar ve kurgular, her sahne ayrı çizilir, video telefonda müzikle birleştirilir
- **Müzik:** MusicGen, o olmazsa Pusula'nın kendi bestecisi (telefonda)

**Adres:** https://pmrkilinc-coder.github.io/Pusula/

## Kullanım

1. Sayfayı iPhone'da Safari ile aç, Paylaş → **Ana Ekrana Ekle**.
2. [console.groq.com/keys](https://console.groq.com/keys) adresinden ücretsiz bir anahtar al ve Pusula'ya yapıştır.
3. İstersen internetsiz kullanım için yedek modeli indir.
4. Görsel, video ve müzik için Ayarlar'a ücretsiz bir Hugging Face anahtarı (Read) gir. Anahtarsız da çalışır ama günlük hak azdır.

Örnekler: "pencerede uyuyan turuncu bir kedi çiz", "denizde gün batımı videosu yap", "sakin bir piyano müziği üret". Sonra "müziği daha hızlı yap" gibi değişiklik isteyebilirsin.

Anahtar ve sohbetler yalnızca kendi telefonunda saklanır.

---

Pamir Kılınç tarafından yapıldı.
