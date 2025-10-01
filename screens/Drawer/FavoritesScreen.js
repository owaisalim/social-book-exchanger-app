import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';  
import { useFavorites } from '../FavoritesContext';
const FavoritesScreen = () => {
  const { favorites, removeFromFavorites } = useFavorites();  
  return (
    <View style={{ flex: 1, backgroundColor: '#f8f9fa', padding: 16 }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
        <Ionicons name="heart" size={28} color="#ff6347" style={{ marginRight: 10 }} />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#333' }}>Your Favorite Books</Text>
      </View>

      {favorites.length > 0 ? (
        <ScrollView>
          {favorites.map((book, index) => (
            <View
              key={index}
              style={{
                marginBottom: 16,
                backgroundColor: '#fff',
                borderRadius: 10,
                overflow: 'hidden',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 3,
              }}
            >
              <Image
                source={{ uri: book.image }}
                style={{ width: '100%', height: 200 }}
              />
              <View style={{ padding: 12 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#333', textAlign: 'center' }}>
                  {book.title}
                </Text>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 10,
                    paddingVertical: 10,
                    backgroundColor: '#ff6347',
                    borderRadius: 5,
                  }}
                  onPress={() => removeFromFavorites(book)}
                >
                  <Ionicons name="trash-bin" size={20} color="#fff" style={{ marginRight: 5 }} />
                  <Text style={{ color: '#fff', fontSize: 16 }}>Remove from Favorites</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="heart-dislike-outline" size={80} color="#ccc" />
          <Text style={{ fontSize: 18, color: '#666', marginTop: 10 }}>No favorite books yet!</Text>
        </View>
      )}
    </View>
  );
};

export default FavoritesScreen;
