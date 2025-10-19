// App.tsx
// ===============================================
// Arquivo principal do aplicativo React Native + Expo
// com navegação entre telas e tema estilo Matrix.
// ===============================================

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importando as telas criadas
import HomeScreen from './screens/HomeScreen';
import ContactScreen from './screens/ContactScreen';
import SobreScreen from './screens/SobreScreen';


// Criando o Stack Navigator (pilha de navegação)
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // NavigationContainer é o provedor de navegação principal
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // Oculta o cabeçalho padrão
          animation: 'slide_from_right', // Transição entre telas
        }}
      >
        {/* Tela inicial */}
        <Stack.Screen name="Home" component={HomeScreen} />

        {/* Tela de contato */}
        <Stack.Screen name="Contact" component={ContactScreen} />
        {/* Tela sobre */}
        <Stack.Screen name="Sobre" component={SobreScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
