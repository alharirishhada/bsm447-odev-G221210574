import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Liste ekranı</Text>
      <Button
        title="Detaya git (deneme)"
        onPress={() =>
          navigation.navigate('Detay', { kayit: { id: 1, ad: 'Deneme' } })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});