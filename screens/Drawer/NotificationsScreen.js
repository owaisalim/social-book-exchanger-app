// screens/NotificationScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

const NotificationsScreen = () => {
  // Sample user profile data
  const userProfile = {
    name: 'John Doe',
    email: 'johndoe@example.com',
    profilePic: 'https://randomuser.me/api/portraits/men/1.jpg', // Placeholder profile picture URL
  };

  // Sample notification data
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Order Update', description: 'Your book exchange order has been shipped.', time: '2 hours ago' },
    { id: '2', title: 'New Message', description: 'You have a new message from Jane.', time: '1 hour ago' },
    { id: '3', title: 'Promotion', description: '50% off on your next book exchange.', time: 'Yesterday' },
    { id: '4', title: 'Reminder', description: 'Don\'t forget to return "The Great Gatsby" by Friday.', time: '2 days ago' },
    { id: '5', title: 'Book Availability', description: 'The book you requested is now available.', time: '3 days ago' },
  ]);

  // Render function for each notification item
  const renderNotificationItem = ({ item }) => (
    <View style={styles.notificationItem}>
      <View style={styles.notificationHeader}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* User Profile Section */}
      <View style={styles.profileContainer}>
        <Image source={{ uri: userProfile.profilePic }} style={styles.profilePic} />
        <View>
          <Text style={styles.userName}>{userProfile.name}</Text>
          <Text style={styles.userEmail}>{userProfile.email}</Text>
        </View>
      </View>

      {/* Notification List */}
      <FlatList
        data={notifications}
        renderItem={renderNotificationItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No Notifications</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    padding: 20,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  list: {
    paddingBottom: 20,
  },
  notificationItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#aaa',
    marginTop: 50,
  },
});

export default NotificationsScreen;



