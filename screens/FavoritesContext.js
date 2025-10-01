// FavoritesContext.js
import React, { createContext, useState, useContext } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const addToFavorites = (book) => {
    if (!favorites.find(fav => fav.title === book.title)) {
      setFavorites([...favorites, book]);
    }
  };

  const removeFromFavorites = (book) => {
    setFavorites(favorites.filter(fav => fav.title !== book.title));
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};
