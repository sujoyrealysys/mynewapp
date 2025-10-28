import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabnavigation from './BottomTabnavigation'; 
const Stack = createNativeStackNavigator(); 
const Mainstacknavigation = () => {
  return (
    <Stack.Navigator>
       <Stack.Screen name="BottomTabnavigation" component={BottomTabnavigation} options={{ headerShown: false }}/>
    </Stack.Navigator>
  )
}

export default Mainstacknavigation

const styles = StyleSheet.create({})