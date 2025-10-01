import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FavoritesProvider } from './screens/FavoritesContext';
// Import your screens
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignUp';
import HomeScreen from './screens/HomeScreen';
import MessagesScreen from './screens/MessagesScreen';
import ExchangeScreen from './screens/ExchangeScreen';
import ProfileScreen from './screens/ProfileScreen';

import UploadBookScreen from './screens/UploadBookScreen';
import NotificationsScreen from './screens/Drawer/NotificationsScreen';
import FavoritesScreen from './screens/Drawer/FavoritesScreen';
import DetailScreen from './screens/DetailScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Splash from './screens/Splashscreen';
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Tab Navigator for main app screens
const AppTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          let iconSize = focused ? 30 : 24; // Increase size for focused state

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Messages') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Upload') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
            color = 'black';
            iconSize = focused ? 30 : 24;
          } else if (route.name === 'Exchange') {
            iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={iconSize}
              color={color}
              style={{ fontWeight: focused ? 'bold' : 'normal' }}
            />
          );
        },
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: 'lightgray',
        tabBarStyle: {
          backgroundColor: '#00A9E8',
        },
      })}>
      <Tab.Screen name="Home" options={{ headerShown: false }} component={HomeScreen} />
      <Tab.Screen
        options={{
          title: 'Conversations',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#00A9E8',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
        name="Messages"
        component={MessagesScreen}
      />
      <Tab.Screen
        options={{
          title: 'Upload books',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#00A9E8',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
        name="Upload"
        component={UploadBookScreen}
      />
      <Tab.Screen
        options={{
          title: 'Exchange',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#00A9E8',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
        name="Exchange"
        component={ExchangeScreen}
      />
      <Tab.Screen
        options={{
          title: 'Profile',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#00A9E8',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
};

// Drawer Navigator for notifications and favorites
const MyDrawer = () => {
  return (
    <Drawer.Navigator screenOptions={{
      overlayColor:"#00A9E8",
      drawerActiveTintColor:'#00A9E8',
      headerTintColor:"#00A9E8",
      drawerInactiveTintColor:"#00A9E8"
    }} >
      <Drawer.Screen options={{headerShown:false}} name="Home" component={AppTabs} />
      <Drawer.Screen options={{
          title: 'Notifications',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#00A9E8',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }} name="Notifications" component={NotificationsScreen} />
      <Drawer.Screen options={{
          title: 'Favorites',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#00A9E8',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}  name="Favorites" component={FavoritesScreen} />
    </Drawer.Navigator>
  );
};

// Main navigation stack
const App = () => {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash">
          <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
          <Stack.Screen options={{
              title: 'Login',
              headerTitleAlign: 'center',
              headerStyle: {
                backgroundColor: '#00A9E8',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }} name="Login"  component={LoginScreen} />
          <Stack.Screen options={{
              title: 'Sign up',
              headerTitleAlign: 'center',
              headerStyle: {
                backgroundColor: '#00A9E8',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }} name="Signup" component={SignupScreen} />
          <Stack.Screen name="Home" component={MyDrawer} options={{ headerShown: false }} />
          <Stack.Screen
            options={{
              title: 'Borrow/Exchange',
              headerTitleAlign: 'center',
              headerStyle: {
                backgroundColor: '#00A9E8',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
            name="DetailScreen"
            component={DetailScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
};

export default App;
