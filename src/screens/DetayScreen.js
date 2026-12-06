import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { kayit } = route.params;

  return (
    <View style={styles.container}>
      <Text>Detay ekranı</Text>
      <Text>Gelen kayıt: {kayit.ad}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});