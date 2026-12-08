import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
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
  const [arama, setArama] = useState('');

  // Ekran açılınca veriyi API'den bir kez çek
  useEffect(() => {
    fetch(API_URL)
      .then((cevap) => cevap.json())
      .then((veri) => {
        // Ödül yılına göre sırala (eskiden yeniye)
        const sirali = [...veri.laureates].sort(
          (a, b) => Number(yiliGetir(a)) - Number(yiliGetir(b))
        );
        setListe(sirali);
      })
      .catch((hata) => console.log('Hata:', hata))
      .finally(() => setYukleniyor(false));
  }, []);

  // Arama: büyük/küçük harfe duyarsız
  const filtreliListe = liste.filter((kayit) =>
    adiGetir(kayit).toLowerCase().includes(arama.toLowerCase())
  );

  if (yukleniyor) {
    return (
      <View style={styles.merkez}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  return (
    <View style={styles.kapsayici}>
      <TextInput
        style={styles.arama}
        placeholder="İsimle ara…"
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={filtreliListe}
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
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1 },
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  arama: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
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