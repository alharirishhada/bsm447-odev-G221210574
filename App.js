import { TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import ListeScreen from './src/screens/ListeScreen';
import DetayScreen from './src/screens/DetayScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';
import BilgiScreen from './src/screens/BilgiScreen';
import { KayitlarProvider, useKayitlar } from './src/context/KayitlarContext';
import { RENK } from './src/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tüm üst başlıklar için ortak yeşil stil
const baslikStili = {
  headerStyle: { backgroundColor: RENK.ana },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function Sekmeler() {
  const { kayitlar } = useKayitlar();

  return (
    <Tab.Navigator
      screenOptions={({ navigation }) => ({
        ...baslikStili,
        tabBarActiveTintColor: RENK.ana,
        tabBarInactiveTintColor: RENK.griYazi,
        // Sol üstteki ☰ düğmesi
        headerLeft: () => (
          <TouchableOpacity onPress={() => navigation.navigate('Bilgi')} style={{ marginLeft: 16 }}>
            <Ionicons name="menu" size={26} color="#fff" />
          </TouchableOpacity>
        ),
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{
          title: 'Nobel Tıp',
          tabBarIcon: ({ color, size }) => <Ionicons name="list" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color} size={size} />,
          tabBarBadge: kayitlar.length > 0 ? kayitlar.length : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <KayitlarProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={baslikStili}>
          <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetayScreen} />
          <Stack.Screen name="Bilgi" component={BilgiScreen} options={{ title: 'Uygulama Bilgisi' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </KayitlarProvider>
  );
}