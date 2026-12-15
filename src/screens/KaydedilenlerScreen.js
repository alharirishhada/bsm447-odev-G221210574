import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useKayitlar } from '../context/KayitlarContext';
import { RENK, golge } from '../theme';
import { adiGetir, yiliGetir, ulkeGetir } from '../yardimcilar';

export default function KaydedilenlerScreen({ navigation }) {
  const { kayitlar } = useKayitlar();

  // Hiç kayıt yoksa ortada bilgi yazısı göster
  if (kayitlar.length === 0) {
    return (
      <View style={styles.bos}>
        <Text style={styles.bosBaslik}>Henüz kayıt yok</Text>
        <Text style={styles.bosIpucu}>
          Detay ekranındaki "Kaydet" düğmesiyle ekleyebilirsin.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.ekran}>
      <FlatList
        data={kayitlar}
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
  bos: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: RENK.arkaPlan,
  },
  bosBaslik: { fontSize: 18, fontWeight: 'bold', color: RENK.yazi, marginTop: 12 },
  bosIpucu: { fontSize: 14, color: RENK.griYazi, textAlign: 'center', marginTop: 6 },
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
});