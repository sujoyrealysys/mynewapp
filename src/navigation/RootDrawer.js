 import * as React from 'react'; 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HomeScreen from '../screens/main/HomeScreen/index.js';
import ProductScreen from '../screens/main/ProductScreen/index.js';
import ProfileScreen from '../screens/main/ProfileScreen/index.js';
import NotificationBell from '../screens/main/HomeScreen/components/Notification.js'; 
const Tab = createBottomTabNavigator();  
export default function RootDrawer() {
  return ( 
      <Tab.Navigator
      
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: 'rgba(33, 107, 243, 1)',
        tabBarInactiveTintColor: '#757575', 
        headerRight: () => route.name !== 'Profile' && <NotificationBell />,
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
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Product" component={ProductScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} /> 
    </Tab.Navigator>
  );
}