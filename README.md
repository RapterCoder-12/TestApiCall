# iCorp Interview Task — Test API bilan ishlash

Ushbu loyiha iCorp test API bilan HTTP-kommunikatsiya va ma'lumotlar bilan ishlash ko‘nikmalarini namoyish etish uchun yozilgan.  
Skript bitta serverga POST va GET so‘rov yuboradi, webhook orqali kelgan ma’lumotni qabul qiladi, ikkita kodni birlashtiradi va yakuniy xabarni chiqaradi.

---

## Vazifa

1. `https://test.icorp.uz/interview.php` manziliga `msg` va `url` maydonlari bilan POST yuborish.
2. Javobdan birinchi qism (part1) ni olish.
3. Webhook URL orqali ikkinchi qism (part2) ni qabul qilish.
4. `part1 + part2` qilib birlashtirish.
5. Shu birlashtirilgan `code` bilan ayni endpointga GET so‘rov yuborish.
6. Server qaytaradigan final xabarni chiqarish.

---

## Texnologiyalar

- Node.js
- Express
- Axios
- Webhook.site API

## Ishga tushirish

- Shunchaki yuklang va node index.js