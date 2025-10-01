import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DetailScreen = ({ route }) => {
  const navigation = useNavigation();
  const { book } = route.params;  
  const handleAction = (action) => {
    Alert.alert(
      `Confirm ${action}`,
      `Are you sure you want to ${action} this book?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            Alert.alert('Success', `Your request to ${action} the book has been sent!`, [
              {
                text: 'OK',
                onPress: () => console.log(`${action} confirmed`),
              },
            ]);
          },
        },
      ],
      { cancelable: true }
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your selected book</Text>
      <Image source={{ uri: book.image }} style={styles.bookImage} />
      <Text style={styles.bookTitle}>{book.title}</Text>   
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.optionButton} onPress={() => handleAction('Borrow')}>
          <Text style={styles.optionText}>Borrow</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionButton} onPress={() => handleAction('Exchange')}>
          <Text style={styles.optionText}>Exchange</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  heading: {
    marginBottom: 20,
    fontSize: 15,
    fontWeight: 'bold',
  },
  bookImage: {
    width: '90%',
    height: '60%',
    borderRadius: 10,
    marginBottom: 20,
  },
  bookTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  optionButton: {
    backgroundColor: '#00AEEF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  optionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DetailScreen;
