// src/navigation/MainTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HomeScreen from '../../screens/main/HomeScreen';
import DashboardScreen from '../../screens/main/DashboardScreen';
import ProfileScreen from '../../screens/main/ProfileScreen';
import CartScreen from '../../screens/main/CartScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabnavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#FE5691',
        tabBarInactiveTintColor: '#3d69ebff',  
        tabBarIcon: ({ color, size }) => {
          let iconName;  
          if (route.name === 'Profile') {
            iconName = 'person';
          } else if (route.name === 'Menu') {
            iconName = 'menu';
          } else if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Cart') {
            iconName = 'shopping-cart';
          } else if (route.name === 'Dashboard') {
            iconName = 'apps';
          } 
          return <MaterialIcons name={iconName} size={28} color={color} />;
        },
      })}
    >
      
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Cart" component={CartScreen} options={{ headerShown: false }} /> 
      <Tab.Screen name="Menu" component={HomeScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
    
  );
}
