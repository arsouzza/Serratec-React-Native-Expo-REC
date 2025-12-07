import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  ActivityIndicator,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';

import { FavoritesContext } from '../context/FavoritesContext';
import { RootStackParamList } from '../../App';

type BreedDetailRouteProp = RouteProp<
  RootStackParamList,
  'BreedDetail'
>;

type Props = {
  route: BreedDetailRouteProp;
};

export default function BreedDetail({ route }: Props) {
  const { breedName } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  const isFavorite = favorites.includes(breedName || '');

  useEffect(() => {
    fetch(
      `https://dog.ceo/api/breed/${breedName}/images/random`
    )
      .then((res) => res.json())
      .then((json) => setImage(json.message))
      .catch(() => setImage(null))
      .finally(() => setLoading(false));
  }, [breedName]);

  const handleConfirm = () => {
    toggleFavorite(breedName || '');
    setModalVisible(false);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={styles.title}>{breedName}</Text>

      {image && (
        <Image
          source={{ uri: image }}
          style={styles.image}
        />
      )}

      <Button
        title={
          isFavorite
            ? 'Remover dos Favoritos'
            : 'Adicionar aos Favoritos'
        }
        onPress={() => setModalVisible(true)}
      />

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              Confirmação
            </Text>

            <Text style={styles.modalText}>
              Deseja {isFavorite ? 'remover' : 'adicionar'}{" "}
              <Text style={{ fontWeight: 'bold' }}>
                {breedName}
              </Text>{" "}
              dos favoritos?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmText}>
                  Confirmar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    textTransform: 'capitalize',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    marginBottom: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '85%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cancelButton: {
    marginRight: 12,
  },
  cancelText: {
    color: '#999',
    fontSize: 16,
  },
  confirmButton: {},
  confirmText: {
    color: '#007bff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
