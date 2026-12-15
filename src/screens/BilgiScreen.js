import { View, Text, StyleSheet } from 'react-native';
import { RENK } from '../theme';

export default function BilgiScreen() {
  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>  Nobel Tıp</Text>
      <Text style={styles.yazi}>  Nobel Fizyoloji veya Tıp Ödülü sahipleri</Text>
      <Text style={styles.yazi}>  Veri kaynağı: api.nobelprize.org</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, padding: 20, backgroundColor: RENK.arkaPlan },
  baslik: { fontSize: 22, fontWeight: 'bold', color: RENK.ana, marginBottom: 10 },
  yazi: { fontSize: 15, marginBottom: 6 },
});