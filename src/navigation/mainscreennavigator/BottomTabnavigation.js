// src/navigation/MainTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../../screens/main/HomeScreen'; 

const Tab = createBottomTabNavigator();

export default function BottomTabnavigation() {
  return (
    <Tab.Navigator
    
    >
      <Tab.Screen name="Home" component={HomeScreen} /> 
    </Tab.Navigator>
  );
}
