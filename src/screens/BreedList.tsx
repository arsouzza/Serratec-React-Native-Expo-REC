import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Button,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import BreedItem from '../components/BreedItem';
import { FavoritesContext } from '../context/FavoritesContext';
import { RootStackParamList } from '../../App';

type BreedListNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Breeds'
>;

type Props = {
  navigation: BreedListNavigationProp;
};

type DogApiResponse = {
  message: Record<string, unknown>;
  status: string;
};

type Thumbs = {
  [key: string]: string | null;
};

export default function BreedList({ navigation }: Props) {
  const [breeds, setBreeds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [thumbs, setThumbs] = useState<Thumbs>({});

  const { favorites } = useContext(FavoritesContext);

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/list/all')
      .then((res) => res.json())
      .then(async (json: DogApiResponse) => {
        const list = Object.keys(json.message);
        setBreeds(list);

        const slice = list.slice(0, 20);
        const thumbsObj: Thumbs = {};

        await Promise.all(
          slice.map(async (breed) => {
            try {
              const r = await fetch(
                `https://dog.ceo/api/breed/${breed}/images/random`
              );
              const j: { message: string } = await r.json();
              thumbsObj[breed] = j.message;
            } catch (e) {
              thumbsObj[breed] = null;
            }
          })
        );

        setThumbs(thumbsObj);
      })
      .catch((err) => console.warn(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Raças ({breeds.length})</Text>

        <Button
          title={`Favoritos (${favorites.length})`}
          onPress={() =>
            navigation.navigate('BreedDetail', {
              isFavorites: true,
            })
          }
        />
      </View>

      <FlatList
        data={breeds}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <BreedItem
            name={item}
            image={thumbs[item]}
            onPress={() =>
              navigation.navigate('BreedDetail', {
                breedName: item,
                isFavorites: false,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  title: { fontSize: 18, fontWeight: 'bold' },
});
