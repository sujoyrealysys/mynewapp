
import * as React from 'react';
//import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
//import { GestureHandlerRootView } from 'react-native-gesture-handler';
import HomeScreen from '../../screens/main/HomeScreen.js';
import AdminScreen from '../../screens/main/AdminScreen.js';
//import AuthScreen from '../../src/screens/auth/AuthScreen.js';


    const Drawer = createDrawerNavigator(); 
    export default function RootDrawer() {
      return (
        <NavigationContainer> 
           {
            <Drawer.Navigator initialRouteName="Home">
                <Drawer.Screen name="Home" component={HomeScreen} />
                <Drawer.Screen name="Profile" component={AdminScreen} />
              {/*   <Drawer.Screen name="Auth" component={AuthScreen} /> */}
            </Drawer.Navigator> 
            }
        </NavigationContainer>
      );
    }
    
   