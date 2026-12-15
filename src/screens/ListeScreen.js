import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RENK, golge } from '../theme';
import { adiGetir, yiliGetir, ulkeGetir } from '../yardimcilar';

const API_URL = 'https://api.nobelprize.org/2.1/laureates?limit=30&nobelPrizeCategory=med';

export default function ListeScreen({ navigation }) {
  const [liste, setListe] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [arama, setArama] = useState('');

  // Ekran açılınca veriyi bir kez çek ve ödül yılına göre sırala
  useEffect(() => {
    fetch(API_URL)
      .then((cevap) => cevap.json())
      .then((veri) => {
        const sirali = [...veri.laureates].sort(
          (a, b) => Number(yiliGetir(a)) - Number(yiliGetir(b))
        );
        setListe(sirali);
      })
      .catch((hata) => console.log(hata))
      .finally(() => setYukleniyor(false));
  }, []);

  // Büyük/küçük harf fark etmeden isme göre ara
  const filtreliListe = liste.filter((kayit) =>
    adiGetir(kayit).toLowerCase().includes(arama.toLowerCase())
  );

  // Veri gelene kadar gri iskelet kartlar göster
  if (yukleniyor) {
    return (
      <View style={styles.ekran}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <View key={n} style={styles.iskelet} />
        ))}
      </View>
    );
  }

  return (
    <View style={styles.ekran}>
      <View style={styles.aramaKutusu}>
        <Ionicons name="search" size={18} color={RENK.griYazi} />
        <TextInput
          style={styles.aramaInput}
          placeholder="İsimle ara…"
          placeholderTextColor={RENK.griYazi}
          value={arama}
          onChangeText={setArama}
        />
      </View>

      <FlatList
        data={filtreliListe}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.kart}
            onPress={() => navigation.navigate('Detay', { kayit: item })}
          >
            <View style={styles.yilKutusu}>
              <Text style={styles.yil}>{yiliGetir(item)}</Text>
            </View>
            <View style={styles.yazilar}>
              <Text style={styles.ad} numberOfLines={1}>{adiGetir(item)}</Text>
              <Text style={styles.ulke}>{ulkeGetir(item)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={RENK.griYazi} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: RENK.arkaPlan },
  aramaKutusu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENK.kart,
    margin: 16,
    marginBottom: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    ...golge,
  },
  aramaInput: { flex: 1, paddingVertical: 10, marginLeft: 8, fontSize: 15, color: RENK.yazi },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENK.kart,
    marginHorizontal: 16,
    marginTop: 10,
    padding: 12,
    borderRadius: 14,
    ...golge,
  },
  yilKutusu: { backgroundColor: RENK.altinAcik, borderRadius: 8, paddingVertical: 6, paddingHorizontal: 8 },
  yil: { color: RENK.altin, fontWeight: 'bold' },
  yazilar: { flex: 1, marginHorizontal: 12 },
  ad: { fontSize: 16, fontWeight: '600', color: RENK.yazi },
  ulke: { fontSize: 13, color: RENK.griYazi, marginTop: 2 },
  iskelet: {
    height: 60,
    backgroundColor: '#E1E7E4',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 10,
  },
});