# ATLAS — Flow videolari: qolgan ishlar

Sayt `videos/<nom>.mp4` fayllarini o‘zi topadi. Kodni o‘zgartirish shart emas: faylni to‘g‘ri nom bilan `videos/` papkasiga qo‘yib, sahifani yangilasangiz bo‘ldi.
Video hero’da, uchib keladigan kartochkada, orqa fonda (butun ekran) va kolleksiya kartochkasida (sichqoncha ustiga kelganda) o‘ynaydi.

## Holat

| Ko‘ylak | Video | Fayl nomi (`videos/` ichida) |
|---|---|---|
| Marg‘ilon klassik (sariq, katta qizil romb) | ✅ saytda (1080p) | `margilon-klassik.mp4` |
| Samarqand lolasi (qizil, lola naqshli) | ⏳ Flow’da tayyor, yuklab olish kerak | `samarqand-lolasi.mp4` |
| Xiva firuzasi (firuza rang) | ⏳ Flow’da tayyor, yuklab olish kerak | `xiva-firuzasi.mp4` |
| Farg‘ona bahori (pushti-yashil) | ⏳ Flow’da tayyor, yuklab olish kerak | `fargona-bahori.mp4` |
| Registon oqshomi (binafsha-oltin) | ⏳ Flow’da tayyor, yuklab olish kerak | `registon-oqshomi.mp4` |
| Shahrisabz anori (qizil-marjon yo‘l-yo‘l) | ⏳ Flow’da tayyor, yuklab olish kerak | `shahrisabz-anori.mp4` |
| Toshkent nafosati (qora-oltin) | ⏳ Flow’da tayyor, yuklab olish kerak | `toshkent-nafosati.mp4` |
| **Buxoro tongi (to‘q sariq)** | ❌ hali yaratilmagan | `buxoro-tongi.mp4` |

## 1. Tayyor 6 ta videoni yuklab olish

Flow → “Nov 29 - 09:39” loyihasi → chapdagi **Videos** bo‘limi. Ko‘ylakni rangidan taniysiz.
Har birida **⋮ → Download → 720p (Original size)** ni bosing. Shu o‘lcham yetarli: sahifada bir vaqtda bir nechta video o‘ynaydi, kichik fayl esa sahifani yengil qiladi.
Yuklangan faylni yuqoridagi jadvaldagi nom bilan `videos/` papkasiga qo‘ying.

## 2. Buxoro tongi videosini yaratish

1. Flow’da prompt panelini **Video → Frames** rejimiga o‘tkazing. Sozlamalar: **16:9, 720p, 8 s, x1** (24 kredit).
2. **Start** → **Upload media** → `images/originals/buxoro-tongi-2k.jpg` faylini tanlang. Shunda saytdagi rasmning aynan o‘zi olinadi; Flow’da to‘q sariq variant ikkita bo‘lgani uchun shu yo‘l ishonchli.
3. **End** → shu rasmning o‘zini tanlang. Boshi va oxiri bir xil bo‘lsa, video uzilmasdan aylanadi.
4. Prompt:

```
The same dress on an invisible mannequin, centered, deep crimson red studio backdrop. Camera almost static with a very slight gentle drift that returns to the starting framing, seamless loop. A gentle breeze makes the silk skirt and sleeves sway softly, warm light glides across the ikat pattern and the silk shimmers. Calm, elegant, luxurious. The dress stays centered and full length is always visible. No people, no hands, no text.
```

5. Tayyor bo‘lgach: **⋮ → Download → 720p** → `videos/buxoro-tongi.mp4`.

## 3. Tekshirish

Sahifani yangilang (`index.html` yoki `http://127.0.0.1:8080`). Video topilmasa, sayt jim turib rasmni ko‘rsataveradi, shuning uchun nomdagi xato sahifani buzmaydi, faqat video chiqmaydi.

---

### Rasm prompti (yangi ko‘ylak qo‘shish uchun, Nano Banana, 16:9)

```
Studio fashion product photograph, 16:9 landscape. A traditional Uzbek women's dress (ko'ylak) displayed on an invisible ghost mannequin, full length from neckline to hem, perfectly centered, occupying about 75% of the frame height, generous empty space on the left and right. Loose ankle-length A-line silhouette, long straight sleeves with contrasting {TRIM} cuff bands, round neckline with thin {TRIM} piping and a short placket, {TRIM} hem band. Fabric: hand-woven Margilan khan-atlas silk ikat (abr), {FABRIC}, with the characteristic feathered, slightly blurred edges of hand-dyed ikat and a soft silk sheen. Background: seamless deep crimson red studio backdrop, soft warm spotlight behind the dress, subtle floor shadow. Photorealistic, crisp fabric texture, soft diffused lighting. No people, no face, no hands, no text, no logo, no watermark.
```

Rasm: **⋮ → Download → 2K**, so‘ng 1920px JPG qilib `images/<nom>.jpg` ga qo‘yiladi (aslini `images/originals/` da saqlash mumkin).
