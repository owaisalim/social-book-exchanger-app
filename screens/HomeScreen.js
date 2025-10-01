import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Image, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useFavorites } from './FavoritesContext'; 

const HomeScreen = () => {
    const [userName, setUserName] = useState('')
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();  

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  useEffect(() => {
   
  

    const getUserName = async () => {
      const user = auth.currentUser;
      if (user) {
        console.log('User is authenticated: ', user.email);
        // Fetch user data from Firestore
        const userDoc = await getDoc(doc(firestore, "users", user.uid));
        if (userDoc.exists()) {
          const { firstName, lastName } = userDoc.data();
          console.log('User data:', { firstName, lastName });
          setUserName(`${firstName} ${lastName}`); // Set the user's real name
        } else {
          console.log('User document does not exist in Firestore');
        }
      } else {
        console.log('No user is logged in');
      }
    };

    getUserName();
  }, []); // Empty dependency array ensures this runs once when the component mounts

   

  const books = [
    { title: 'Milk and Honey', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794' },
    { title: 'To Kill a Mockingbird', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66' },
    // Other book details...
  ];



  const renderBooks = () => {
    let filteredBooks = books;

    if (searchQuery) {
      filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (activeTab === 'Recommended') {
      filteredBooks = books.slice(0, 2); 
    } else if (activeTab === 'Searched Books') {
      filteredBooks = books.slice(2, 4);
    }

    return filteredBooks; 
  };

  const isFavorite = (book) => {
    return favorites.some(favBook => favBook.title === book.title);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}  
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
      <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: '#fff' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 }}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Ionicons name="menu" size={28} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            <Ionicons name="person-circle" size={28} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Welcome Text with Real User Name */}
        <View style={{ paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 20, color: '#666', fontWeight: "bold" }}>
            Welcome, {userName}
          </Text>
          <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 30 }}>
            Find Your Dream Book
          </Text>
        </View>

        {/* Search Bar */}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 50 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, backgroundColor: '#f1f1f1', borderRadius: 10, paddingHorizontal: 10 }}>
            <Ionicons name="search-outline" size={24} color="#666" />
            <TextInput
              placeholder="Find your favourite book"
              style={{ flex: 1, padding: 10 }}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            style={{
              backgroundColor: '#00AEEF',
              padding: 10,
              borderRadius: 10,
              justifyContent: 'center',
              marginLeft: 8,
            }}
          >
            <Ionicons name="options-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 16 }}>
          {['All', 'Recommended', 'Searched Books'].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                marginHorizontal: 10,
                paddingVertical: 5,
                paddingHorizontal: 10,
                borderWidth: 2,
                borderRadius: 5,
                borderColor: activeTab === tab ? '#000' : '#ccc',
              }}
            >
              <Text style={{ color: activeTab === tab ? '#000' : '#666' }}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Book Grid */}
        <ScrollView contentContainerStyle={{ paddingHorizontal: 16 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {renderBooks().map((book, index) => (
              <View key={index} style={{ width: '45%', marginBottom: 16 }}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('DetailScreen', { book })}
                >
                  <Image
                    source={{ uri: book.image }}
                    style={{ width: '100%', height: 200, borderRadius: 10 }}
                  />
                  <Text style={{ marginTop: 8, textAlign: 'center' }}>{book.title}</Text>
                </TouchableOpacity>

                {/* Add to Favorites Button */}
                <TouchableOpacity
                  style={{
                    marginTop: 10,
                    paddingVertical: 10,
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                  }}
                  onPress={() => {
                    if (isFavorite(book)) {
                      removeFromFavorites(book);  
                    } else {
                      addToFavorites(book);  
                    }
                  }}
                >
                  <Ionicons
                    name={isFavorite(book) ? 'star' : 'star-outline'} 
                    size={24}
                    color={isFavorite(book) ? '#FFD700' : '#666'}  
                    style={{ marginRight: 5 }}
                  />
                  <Text style={{ color: isFavorite(book) ? '#FFD700' : '#666' }}>
                    {isFavorite(book) ? 'Favorited' : 'Add to Favorites'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;
