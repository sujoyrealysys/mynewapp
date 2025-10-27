// src/navigation/MainTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HomeScreen from '../../screens/main/HomeScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabnavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: 'rgba(33, 107, 243, 1)',
        tabBarInactiveTintColor: '#757575',  
        tabBarIcon: ({ color, size }) => {
          let iconName;  
          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Product') {
            iconName = 'production-quantity-limits';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          }
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Product" component={HomeScreen} options={{ title: 'Products' }} />
      <Tab.Screen name="Profile" component={HomeScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
    
  );
}
