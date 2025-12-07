import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';

// Tipagem das props
type BreedItemProps = {
  name: string;
  image?: string | null;
  onPress: (event: GestureResponderEvent) => void;
};

export default function BreedItem({
  name,
  image,
  onPress,
}: BreedItemProps): JSX.Element {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {image ? (
        <Image source={{ uri: image }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.placeholder]} />
      )}
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 12,
  },
  placeholder: { backgroundColor: '#ddd' },
  name: { fontSize: 16 },
});
