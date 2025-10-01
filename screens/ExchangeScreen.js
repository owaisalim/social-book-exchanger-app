


import React, { useState } from 'react';
import { View, Text, TextInput, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
const ExchangeScreen = ({}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation()
  // Active Tab State
  const [activeTab, setActiveTab] = useState('All');

  const books = [
    {
      title: 'Milk and Honey',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794',
    },
    {
      title: 'To Kill a Mockingbird',
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66',
    },
    {
      title: 'The Lord of the Rings',
      image: 'https://images.unsplash.com/photo-1553729784-e91953dec042',
    },
    {
      title: 'Flash and Bones',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87',
    },
    {
      title: '1984',
      image: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d',
    },
    {
      title: 'Pride and Prejudice',
      image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4',
    },
    {
      title: 'The Great Gatsby',
      image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765',
    },
    {
      title: 'Harry Potter and the Sorcerer\'s Stone',
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350',
    },
    {
      title: 'The Catcher in the Rye',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794',
    },
    {
      title: 'Brave New World',
      image: 'https://images.unsplash.com/photo-1563201517-e8b47abf2d45',
    },
  ];
  

  // Function to render books based on the active tab
  const renderBooks = () => {
    if (activeTab === 'All') {
      return books; // All books
    } else if (activeTab === 'Recommended') {
      return books.slice(0, 2); // Show only the first two books as an example for recommended
    } else {
      return books.slice(2, 4); // Show the last two books as an example for searched
    }
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: '#fff' }}>
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' ,marginBottom:15 }}>Available books for borrow and exchange</Text>
      </View>


      {/* Tabs with Navigation */}
     

      {/* Book Grid */}
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16}}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {renderBooks().map((book, index) => (
           <TouchableOpacity
           key={index}
           style={{ width: '48%', marginBottom: 16 }}
           onPress={() => navigation.navigate('DetailScreen', { book })}  // Pass book data
         >
           <Image
             source={{ uri: book.image }}
             style={{ width: '100%', height: 200, borderRadius: 10 }}
           />
           <Text style={{ marginTop: 8, textAlign: 'center' }}>{book.title}</Text>
         </TouchableOpacity>
         
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default ExchangeScreen ;
