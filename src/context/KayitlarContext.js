import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';
const KayitlarContext = createContext(null);

export function KayitlarProvider({ children }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yuklendi, setYuklendi] = useState(false);

  // Uygulama açılınca kayıtları AsyncStorage'dan oku
  useEffect(() => {
    AsyncStorage.getItem(ANAHTAR)
      .then((json) => {
        if (json) setKayitlar(JSON.parse(json));
      })
      .finally(() => setYuklendi(true));
  }, []);

  // Kayıtlar değişince AsyncStorage'a yaz
  useEffect(() => {
    if (yuklendi) {
      AsyncStorage.setItem(ANAHTAR, JSON.stringify(kayitlar));
    }
  }, [kayitlar, yuklendi]);

  const kayitliMi = (id) => kayitlar.some((k) => k.id === id);

  // Kayıtlıysa çıkar, değilse ekle
  const kaydiDegistir = (kayit) => {
    setKayitlar((onceki) =>
      onceki.some((k) => k.id === kayit.id)
        ? onceki.filter((k) => k.id !== kayit.id)
        : [...onceki, kayit]
    );
  };

  return (
    <KayitlarContext.Provider value={{ kayitlar, kayitliMi, kaydiDegistir }}>
      {children}
    </KayitlarContext.Provider>
  );
}

export function useKayitlar() {
  return useContext(KayitlarContext);
}