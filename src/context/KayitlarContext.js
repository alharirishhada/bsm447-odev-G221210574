// Kaydedilenler listesini tüm uygulamada paylaşmak için Context kullanıyoruz.
// Veriler AsyncStorage ile telefona kaydedilir; uygulama kapatılıp açılınca kaybolmaz.
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage'da verinin tutulduğu anahtar (key)
const ANAHTAR = 'kaydedilenler';

// Context nesnesi: Liste, Detay, Kaydedilenler ekranları ve sekme rozeti buradan okur
const KayitlarContext = createContext(null);

// Provider: App.js'te tüm uygulamayı sarar, içindeki her ekran bu verilere erişebilir
export function KayitlarProvider({ children }) {
  // Kaydedilen kişilerin listesi
  const [kayitlar, setKayitlar] = useState([]);
  // Kayıtlar AsyncStorage'dan okundu mu? (okunmadan önce yazma yapılmasın diye)
  const [yuklendi, setYuklendi] = useState(false);

  // 1) Uygulama açılınca kayıtları AsyncStorage'dan oku (sadece bir kez: [] bağımlılığı)
  useEffect(() => {
    AsyncStorage.getItem(ANAHTAR)
      .then((json) => {
        // Kayıt varsa metni (JSON) diziye çevirip state'e koy
        if (json) setKayitlar(JSON.parse(json));
      })
      // Başarılı da olsa hata da olsa okuma bitti
      .finally(() => setYuklendi(true));
  }, []);

  // 2) Kayıtlar her değiştiğinde AsyncStorage'a yaz
  useEffect(() => {
    // yuklendi kontrolü: açılışta boş [] listenin eski kayıtların üzerine yazılmasını önler
    if (yuklendi) {
      AsyncStorage.setItem(ANAHTAR, JSON.stringify(kayitlar));
    }
  }, [kayitlar, yuklendi]);

  // Bu kişi kayıtlı mı? (Detay ekranındaki düğmenin yazısı ve rengi için)
  const kayitliMi = (id) => kayitlar.some((k) => k.id === id);

  // Kayıtlıysa listeden çıkar, değilse listeye ekle
  const kaydiDegistir = (kayit) => {
    setKayitlar((onceki) =>
      onceki.some((k) => k.id === kayit.id)
        ? onceki.filter((k) => k.id !== kayit.id) // çıkar
        : [...onceki, kayit] // ekle (eski diziyi bozmadan yeni dizi)
    );
  };

  // Paylaşılan değerler: liste, kontrol fonksiyonu ve ekle/çıkar fonksiyonu
  return (
    <KayitlarContext.Provider value={{ kayitlar, kayitliMi, kaydiDegistir }}>
      {children}
    </KayitlarContext.Provider>
  );
}

// Ekranlarda kısa kullanım için hook: const { kayitlar } = useKayitlar();
export function useKayitlar() {
  return useContext(KayitlarContext);
}