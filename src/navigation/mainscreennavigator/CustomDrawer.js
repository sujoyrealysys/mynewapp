// src/navigation/CustomDrawer.js
import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const CustomDrawer = (props) => {
  return (
    <View style={{ flex: 1 }}>
      {/* Top section with profile + close button */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => props.navigation.closeDrawer()}
          >
            <MaterialIcons name="close" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.profileSection}>
          <View style={styles.profileCircle}>
            <Image
              source={require('../../assets/profile.png')}
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.profileName}>Lorem Ipsum</Text>
        </View> 
      </View>

      {/* Drawer items */}
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#4a66b9ff',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderBottomRightRadius: 30,
  },
    headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
  }, 
  profileSection: {
    alignItems: 'center',
    flexDirection: 'row',  
    marginTop: 50,
  justifyContent: 'flex-start', // optional: aligns content to the left
  paddingHorizontal: 20,
  },
  profileCircle: {
  //width: 30,
 // height: 30,
  borderRadius: 40,
  backgroundColor: '#fff', // or use any color e.g. '#5DA3FA'
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 6, // for Android shadow
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.9,
  shadowRadius: 3,
   marginRight: 25,
},
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30, 
  },
  profileName: {
    color: '#fff',
    fontSize: 20,
   // marginTop: 10,
    fontWeight: '700', 
  },
});

export default CustomDrawer;
