import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { KayitlarProvider } from './src/context/KayitlarContext';

import ListeScreen from './src/screens/ListeScreen';
import DetayScreen from './src/screens/DetayScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{
          title: 'Nobel Tıp',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Stack: sekmelerin üstünde Detay ekranı açılır
export default function App() {
  return (
    <KayitlarProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Sekmeler"
            component={Sekmeler}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="Detay" component={DetayScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </KayitlarProvider>
  );
}