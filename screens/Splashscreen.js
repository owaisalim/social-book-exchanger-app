import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import { useNavigation } from '@react-navigation/native';

const Splash = () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Display the splash screen for 3 seconds
    const timer = setTimeout(() => {
      if (SplashScreen) { // Check if SplashScreen is available
        SplashScreen.hide();
      }
      navigation.replace('Signup'); // Replace 'Home' with your main route
    }, 3000);

    return () => clearTimeout(timer); // Cleanup the timer
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Frame.png')} // Update the path to your splash image
        style={styles.image}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // Optional: change to your preferred background color
  },
  image: {
    width: '70%', // Adjust as needed
    height: '70%', // Adjust as needed
    resizeMode: 'contain', // or 'cover' depending on your preference
  },
});

export default Splash;
