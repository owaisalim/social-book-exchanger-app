// UploadBookScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const UploadBookScreen = () => {
  const insets = useSafeAreaInsets();
  const [bookName, setBookName] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [imageUri, setImageUri] = useState(null);

  const handleImagePicker = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleUpload = () => {
    // Mock upload functionality
    if (bookName && authorName && imageUri) {
      // Here you can implement the actual upload logic (e.g., API call)
      Alert.alert('Success', 'Book uploaded successfully!', [{ text: 'OK' }]);
      // Reset form
      setBookName('');
      setAuthorName('');
      setImageUri(null);
    } else {
      Alert.alert('Error', 'Please fill in all fields and select an image.', [{ text: 'OK' }]);
    }
  };

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: '#ffffff', paddingHorizontal: 20 }}>
      {/* Header */}
     
      {/* Image Picker */}
      <TouchableOpacity style={styles.imagePicker} onPress={handleImagePicker}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="camera-outline" size={50} color="#888" />
            <Text style={styles.placeholderText}>Select Book Cover</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Book Name Input */}
      <TextInput
        placeholder="Book Name"
        value={bookName}
        onChangeText={setBookName}
        style={styles.input}
      />

      {/* Author Name Input */}
      <TextInput
        placeholder="Author Name"
        value={authorName}
        onChangeText={setAuthorName}
        style={styles.input}
      />

      {/* Upload Button */}
      <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
        <Text style={styles.uploadButtonText}>Upload Book</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 16,
  },
  imagePicker: {
    width: '100%',
    height: 200,
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#888',
    marginTop: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  uploadButton: {
    backgroundColor: '#00A9E8',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  uploadButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default UploadBookScreen;
