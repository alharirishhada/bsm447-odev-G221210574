import { View, Text, ScrollView, Button, Linking, StyleSheet } from 'react-native';
import { adiGetir, yiliGetir } from './ListeScreen';

// Ödül yılındaki yaşı hesapla: ödül yılı - doğum yılı
function yasHesapla(kayit) {
  const dogumTarihi = kayit.birth?.date; // örnek: "1914-02-05"
  const odulYili = Number(yiliGetir(kayit));
  if (!dogumTarihi || !odulYili) return null;

  const dogumYili = Number(dogumTarihi.slice(0, 4));
  return odulYili - dogumYili;
}

export default function DetayScreen({ route }) {
  const { kayit } = route.params;

  const dogumTarihi = kayit.birth?.date ?? 'Bilinmiyor';
  const ulke = kayit.birth?.place?.country?.en ?? 'Bilinmiyor';
  const gerekce = kayit.nobelPrizes?.[0]?.motivation?.en ?? '-';
  const wikipedia = kayit.wikipedia?.english;
  const yas = yasHesapla(kayit);

  return (
    <ScrollView contentContainerStyle={styles.kapsayici}>
      <Text style={styles.ad}>{adiGetir(kayit)}</Text>
      <Text style={styles.yil}>Ödül yılı: {yiliGetir(kayit)}</Text>

      {yas !== null && (
        <Text style={styles.yas}>Ödülü {yas} yaşında aldı</Text>
      )}

      <Text style={styles.baslik}>Doğum tarihi</Text>
      <Text style={styles.deger}>{dogumTarihi}</Text>

      <Text style={styles.baslik}>Doğduğu ülke</Text>
      <Text style={styles.deger}>{ulke}</Text>

      <Text style={styles.baslik}>Ödül gerekçesi</Text>
      <Text style={styles.deger}>{gerekce}</Text>

      {wikipedia && (
        <View style={styles.dugme}>
          <Button
            title="Wikipedia'da aç"
            onPress={() => Linking.openURL(wikipedia)}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: { padding: 20, gap: 6 },
  ad: { fontSize: 24, fontWeight: 'bold' },
  yil: { fontSize: 16, color: '#666' },
  yas: { fontSize: 16, color: '#2a7', fontWeight: 'bold', marginBottom: 10 },
  baslik: { fontSize: 14, color: '#888', marginTop: 12 },
  deger: { fontSize: 16 },
  dugme: { marginTop: 20 },
});