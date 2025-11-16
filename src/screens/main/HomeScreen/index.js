// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'; 
import { useNavigation } from '@react-navigation/native';
export default function HomeScreen() {
    const navigation = useNavigation();

  return (

    <View style={styles.container}>
      <TouchableOpacity  onPress={() => navigation.navigate('test') }><Text style={styles.text}>my page link</Text></TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  text: { 
    fontSize: 20, 
    fontWeight: '600',
  },
});
