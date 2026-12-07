import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const API_URL =
  'https://api.nobelprize.org/2.1/laureates?limit=30&nobelPrizeCategory=med';

// Kişinin adı: knownName yoksa orgName
export function adiGetir(kayit) {
  return kayit.knownName?.en ?? kayit.orgName?.en ?? 'Bilinmiyor';
}

// Ödül yılı: nobelPrizes[0].awardYear
export function yiliGetir(kayit) {
  return kayit.nobelPrizes?.[0]?.awardYear ?? '-';
}

export default function ListeScreen({ navigation }) {
  const [liste, setListe] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  // Ekran açılınca veriyi API'den bir kez çek
  useEffect(() => {
    fetch(API_URL)
      .then((cevap) => cevap.json())
      .then((veri) => setListe(veri.laureates))
      .catch((hata) => console.log('Hata:', hata))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.merkez}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={liste}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { kayit: item })}
        >
          <Text style={styles.ad}>{adiGetir(item)}</Text>
          <Text style={styles.yil}>{yiliGetir(item)}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  ad: { fontSize: 16, flex: 1 },
  yil: { fontSize: 16, color: '#888' },
});