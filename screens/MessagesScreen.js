import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MessageScreen = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hey, I just finished "The Lord of the Rings." Do you want to borrow it?',
      sender: 'other',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=Other',
    },
    {
      id: '2',
      text: 'Sure! I’d love to borrow it. When can I pick it up?',
      sender: 'me',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=Me',
    },
    {
      id: '3',
      text: 'How about this weekend? I can also bring you "To Kill a Mockingbird" in exchange.',
      sender: 'other',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=Other',
    },
    {
      id: '4',
      text: 'That sounds great! I’ll see you Saturday then.',
      sender: 'me',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=Me',
    },
    {
      id: '5',
      text: 'Awesome! Can’t wait to swap books!',
      sender: 'other',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=Other',
    },
    {
      id: '6',
      text: 'By the way, what other books do you have?',
      sender: 'me',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=Me',
    },
    {
      id: '7',
      text: 'I have "1984", "Brave New World", and "Pride and Prejudice". Interested in any of those?',
      sender: 'other',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=Other',
    },
    {
      id: '8',
      text: 'Yes! I’d love to borrow "1984" as well!',
      sender: 'me',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=Me',
    },
    {
      id: '9',
      text: 'Perfect! I’ll bring both on Saturday. See you then!',
      sender: 'other',
      timestamp: new Date(),
      profileImage: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=Other',
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        text: message,
        sender: 'me',
        timestamp: new Date(),
        profileImage: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=Me',
      };

      // Update the messages state
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setMessage('');
    }
  };

  const renderItem = ({ item }) => (
    <View style={[styles.messageContainer, item.sender === 'me' ? styles.myMessage : styles.otherMessage]}>
      <Image source={{ uri: item.profileImage }} style={styles.profileImage} />
      <View style={styles.textContainer}>
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.timestamp}>
          {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
        {item.sender === 'me' && (
          <Text style={styles.status}>✓✓</Text> // Display double tick for sent messages
        )}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      {/* Chat Messages */}
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatContainer}
        inverted={false} // Set to false to show the most recent messages at the bottom
        style={{ flexGrow: 1 }} // Ensure the list takes up full height
      />

      {/* Message Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
          <Ionicons name="send" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chatContainer: {
    paddingVertical: 10,
    paddingBottom: 100, // Additional padding for input area
  },
  messageContainer: {
    maxWidth: '80%',
    padding: 10,
    borderRadius: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#00AEEF',
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f1f1f1',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  messageText: {
    color: '#000',
    marginBottom: 5,
  },
  timestamp: {
    color: '#666',
    fontSize: 12,
  },
  status: {
    color: '#00AEEF', // Color for the double tick
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  sendButton: {
    backgroundColor: '#00AEEF',
    borderRadius: 10,
    padding: 10,
    marginLeft: 8,
  },
});

export default MessageScreen;
