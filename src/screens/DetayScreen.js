import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useKayitlar } from '../context/KayitlarContext';
import { RENK, golge } from '../theme';
import { adiGetir, yiliGetir, ulkeGetir, htmlTemizle } from '../yardimcilar';

// Simge + etiket + değer gösteren küçük satır bileşeni
function BilgiSatiri({ simge, etiket, deger }) {
  return (
    <View style={styles.satir}>
      <View style={styles.simgeKutusu}>
        <Ionicons name={simge} size={18} color={RENK.ana} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.etiket}>{etiket}</Text>
        <Text style={styles.deger}>{deger}</Text>
      </View>
    </View>
  );
}

export default function DetayScreen({ route }) {
  const { kayit } = route.params;
  const { kayitliMi, kaydiDegistir } = useKayitlar();
  const kayitli = kayitliMi(kayit.id);
  const ad = adiGetir(kayit);

  // Ödül yılından doğum yılını çıkararak yaşı hesapla
  const yasHesapla = () => {
    const dogumYili = Number(kayit.birth?.date?.slice(0, 4));
    const odulYili = Number(yiliGetir(kayit));
    if (!dogumYili || !odulYili) return null;
    return odulYili - dogumYili;
  };
  const yas = yasHesapla();

  return (
    <ScrollView style={styles.ekran} contentContainerStyle={{ padding: 16 }}>
      <View style={[styles.kutu, styles.ust]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarHarf}>{ad.charAt(0)}</Text>
        </View>
        <Text style={styles.ad}>{ad}</Text>
        <View style={styles.cipler}>
          <View style={[styles.cip, { backgroundColor: RENK.altinAcik }]}>
            <Ionicons name="trophy" size={14} color={RENK.altin} />
            <Text style={[styles.cipYazi, { color: RENK.altin }]}>{yiliGetir(kayit)}</Text>
          </View>
          {yas !== null && (
            <View style={[styles.cip, { backgroundColor: RENK.anaAcik }]}>
              <Text style={[styles.cipYazi, { color: RENK.ana }]}>Ödülü {yas} yaşında aldı</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.kutu}>
        <BilgiSatiri
          simge="calendar-outline"
          etiket="Doğum tarihi"
          deger={kayit.birth?.date ?? 'Bilinmiyor'}
        />
        <BilgiSatiri simge="earth-outline" etiket="Doğduğu ülke" deger={ulkeGetir(kayit)} />
        <BilgiSatiri
          simge="ribbon-outline"
          etiket="Ödül gerekçesi"
          deger={htmlTemizle(kayit.nobelPrizes?.[0]?.motivation?.en)}
        />
      </View>

      <TouchableOpacity
        style={[styles.dugme, kayitli ? styles.dugmeCikar : styles.dugmeKaydet]}
        onPress={() => kaydiDegistir(kayit)}
      >
        <Ionicons
          name={kayitli ? 'bookmark' : 'bookmark-outline'}
          size={18}
          color={kayitli ? RENK.kirmizi : '#fff'}
        />
        <Text style={[styles.dugmeYazi, { color: kayitli ? RENK.kirmizi : '#fff' }]}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.dugme, styles.dugmeWiki]}
        onPress={() => Linking.openURL(kayit.wikipedia.english)}
      >
        <Ionicons name="open-outline" size={18} color={RENK.ana} />
        <Text style={[styles.dugmeYazi, { color: RENK.ana }]}>Wikipedia'da aç</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: RENK.arkaPlan },
  kutu: { backgroundColor: RENK.kart, borderRadius: 16, padding: 16, marginBottom: 14, ...golge },
  ust: { alignItems: 'center' },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: RENK.ana,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarHarf: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  ad: { fontSize: 22, fontWeight: 'bold', color: RENK.yazi, marginTop: 10, textAlign: 'center' },
  cipler: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 10 },
  cip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 10,
    margin: 4,
  },
  cipYazi: { fontWeight: 'bold' },
  satir: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8 },
  simgeKutusu: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: RENK.anaAcik,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  etiket: { fontSize: 12, color: RENK.griYazi },
  deger: { fontSize: 15, color: RENK.yazi, marginTop: 2 },
  dugme: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderRadius: 12,
    paddingVertical: 13,
    marginBottom: 10,
  },
  dugmeKaydet: { backgroundColor: RENK.ana },
  dugmeCikar: { backgroundColor: RENK.kart, borderWidth: 1.5, borderColor: RENK.kirmizi },
  dugmeWiki: { backgroundColor: RENK.kart, borderWidth: 1.5, borderColor: RENK.ana },
  dugmeYazi: { fontSize: 15, fontWeight: 'bold' },
});