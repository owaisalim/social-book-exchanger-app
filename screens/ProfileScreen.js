import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Profile Picture and Info */}
      <View style={styles.profileContainer}>
       
        <Text style={styles.profileName}></Text>
        <Text style={styles.profileEmail}>{}</Text>

        {/* Edit Profile Button */}
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>

        {/* Bottom border under Edit Profile */}
        <View style={styles.bottomBorder} />
      </View>

      {/* Menu Options */}
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem} onPress={() => console.log('Settings')}>
          <Ionicons name="settings-outline" size={24} color="#00A9E8" />
          <Text style={styles.menuText}>Settings</Text>
          <Ionicons name="chevron-down" size={20} color="#00A9E8" style={styles.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => console.log('Tracing Details')}>
          <Ionicons name="locate-outline" size={24} color="#00A9E8" />
          <Text style={styles.menuText}>Tracing Details</Text>
          <Ionicons name="chevron-down" size={20} color="#00A9E8" style={styles.icon} />
        </TouchableOpacity>

        {/* User Management Option */}
        <TouchableOpacity style={styles.menuItem} onPress={() => console.log('User Management')}>
          <Ionicons name="people-outline" size={24} color="#00A9E8" />
          <Text style={styles.menuText}>User Management</Text>
          <Ionicons name="chevron-down" size={20} color="#00A9E8" style={styles.icon} />
        </TouchableOpacity>

        {/* Bottom border after User Management */}
        <View style={styles.bottomBorder} />

        <TouchableOpacity style={styles.menuItem} onPress={() => console.log('Information')}>
          <Ionicons name="information-circle-outline" size={24} color="#00A9E8" />
          <Text style={styles.menuText}>Information</Text>
          <Ionicons name="chevron-down" size={20} color="#00A9E8" style={styles.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="log-out-outline" size={24} color="#00A9E8" />
          <Text style={styles.menuText}>Logout</Text>
          <Ionicons name="chevron-down" size={20} color="#00A9E8" style={styles.icon} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileContainer: {
    alignItems: 'center',
    padding: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  editButton: {
    backgroundColor: '#00AEEF',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomBorder: {
    width: '100%',
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
  },
  menuContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  menuText: {
    marginLeft: 15,
    fontSize: 16,
    flex: 1, // Push the icon to the right
  },
  icon: {
    marginLeft: 'auto', // Ensures icon is aligned to the end
  },
});

export default ProfileScreen;
