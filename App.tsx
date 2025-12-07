import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BreedList from './src/screens/BreedList';
import BreedDetail from './src/screens/BreedDetail';
import { FavoritesProvider } from './src/context/FavoritesContext';

// Tipagem das rotas
export type RootStackParamList = {
  Breeds: undefined;
  BreedDetail: {
    breedName?: string;
    isFavorites?: boolean;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App(): JSX.Element {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Breeds">
          <Stack.Screen 
            name="Breeds" 
            component={BreedList} 
            options={{ title: 'Confira os seus cães preferidos' }}
          />

          <Stack.Screen
            name="BreedDetail"
            component={BreedDetail}
            options={({ route }) => ({
              title: route.params?.breedName ?? 'Detalhes',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
