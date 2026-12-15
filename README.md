# Nobel Tıp — BSM447 Dönem Ödevi


- **Öğrenci No:** G221210574
- **Ad Soyad:** SHHADA AL HARIRI
- **Konu ve Varyant:** K08 · Nobel Ödülleri — c) Tıp
- **Ek Kural:** 10 · Sekme rozeti
- **Kalıcı Veri Yöntemi:** AsyncStorage



## Uygulama Hakkında

Nobel Fizyoloji veya Tıp Ödülü alanları listeleyen React Native + Expo uygulaması.

- **Liste:** Veri, uygulama çalışırken Nobel Prize API'den çekilir (`fetch` + `useEffect`) ve `FlatList` ile listelenir. Liste ödül yılına göre sıralıdır. Arama kutusu büyük/küçük harfe duyarsızdır.
- **Detay:** Doğum tarihi, doğduğu ülke, ödül gerekçesi ve Wikipedia bağlantısı. Doğum tarihinden ödül yılındaki yaş hesaplanır ("Ödülü 63 yaşında aldı"). Kayıt, navigasyon parametresiyle (`route.params`) alınır.
- **Kaydedilenler:** Kaydedilen kişiler AsyncStorage'a yazılır; uygulama kapatılıp açılınca yerinde durur.
- **Ek kural 10:** Kaydedilenler sekmesinde kayıt sayısını gösteren rozet; kayıt eklenip çıkarılınca güncellenir.

**API:** `https://api.nobelprize.org/2.1/laureates?limit=30&nobelPrizeCategory=med`

## Ekran Görüntüleri

<p>
  <img src="screenshots/liste.jpg" width="250" alt="Liste" />
  <img src="screenshots/detay.jpg" width="250" alt="Detay" />
  <img src="screenshots/kaydedilenler.jpg" width="250" alt="Kaydedilenler" />
</p>

## APK

[NobelTip.apk indir](https://github.com/alharirishhada/bsm447-odev-G221210574/releases/download/v1.0.0/NobelTip.apk)

## Ekran Kaydı

Üç ekranı gösteren ekran kaydı: [Videoyu izle](https://drive.google.com/file/d/1gvj8POy2ItAygEqkj5IQgqxBOy-DmBzc/view?usp=sharing)

## Kullanılan Teknolojiler

- React Native + Expo (SDK 58)
- React Navigation: Bottom Tab + Native Stack
- AsyncStorage
- EAS Build (APK)

## Çalıştırma

```bash
npm install
npx expo start
```