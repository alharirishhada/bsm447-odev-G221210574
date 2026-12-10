import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useKayitlar } from '../context/KayitlarContext';
import { adiGetir, yiliGetir } from './ListeScreen';

export default function KaydedilenlerScreen({ navigation }) {
  const { kayitlar } = useKayitlar();

  if (kayitlar.length === 0) {
    return (
      <View style={styles.merkez}>
        <Text>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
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
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center' },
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