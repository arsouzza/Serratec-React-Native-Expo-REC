import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type FavoritesContextType = {
  favorites: string[];
  toggleFavorite: (breed: string) => void;
  isFavorite: (breed: string) => boolean;
};

type FavoritesProviderProps = {
  children: ReactNode;
};

export const FavoritesContext = createContext<FavoritesContextType>(
  {} as FavoritesContextType
);

export const FavoritesProvider = ({
  children,
}: FavoritesProviderProps): JSX.Element => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const STORAGE_KEY = '@favorites_breeds_v1';

  // Carregar do AsyncStorage
  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          const parsed: string[] = JSON.parse(json);
          setFavorites(parsed);
        }
      } catch (e) {
        console.warn('Falha ao carregar favoritos', e);
      }
    })();
  }, []);

  // Salvar no AsyncStorage
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(favorites)
        );
      } catch (e) {
        console.warn('Falha ao salvar favoritos', e);
      }
    })();
  }, [favorites]);

  // Alternar favoritos
  const toggleFavorite = (breed: string) => {
    setFavorites((prev) => {
      if (prev.includes(breed)) {
        return prev.filter((b) => b !== breed);
      }
      return [...prev, breed];
    });
  };

  const isFavorite = (breed: string) => {
    return favorites.includes(breed);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
