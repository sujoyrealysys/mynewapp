import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from './CustomDrawer';
import Mainstacknavigation from './Mainstacknavigation'; 
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MedicalRecordsScreen from '../../screens/main/MedicalRecordsScreen.js';
//import useAuthStore from '../../store/authStore'; 
const RootNavigation = () => {
  const Drawer = createDrawerNavigator();
  //const { currentPanel, initialized } = useAuthStore();

  // Only determine initial route after auth is initialized
  /* if (!initialized) {
    return null;
  } */

  return (
    <Drawer.Navigator
    
    drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        
          headerStyle: { backgroundColor: '#3d69ebff' },  // Header background color
          headerTintColor: '#fff',                      // Header text/icon color
          drawerStyle: {
            backgroundColor: '#4a66b9ff',                 // Drawer background
            width: 350,
          //  height: 838,
          },
          drawerActiveTintColor: '#dae0e7ff',             // Active label/icon color
          drawerInactiveTintColor: '#ccc',              // Inactive label/icon color
          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: '600',
          }, 
        }}
    >
    <Drawer.Screen  name="MainScreen"  component={Mainstacknavigation} options={{ headerShown: true, drawerItemStyle: { display: 'none' }, }} />     
    <Drawer.Screen name=" " component={MedicalRecordsScreen} 
      options={{ headerShown: true, title: 'Medical Records', 
        drawerIcon: ({ color, size }) => (
            <MaterialIcons name="medical-services" size={size} color={color} />
          ), 
      }}  
    />
    <Drawer.Screen name="Message" component={MedicalRecordsScreen} 
      options={{ headerShown: true,  
        drawerIcon: ({ color, size }) => (
            <MaterialIcons name="message" size={size} color={color} />
          ), 
      }}  
    />
    <Drawer.Screen name="Clinics" component={MedicalRecordsScreen} 
      options={{ headerShown: true,  
        drawerIcon: ({ color, size }) => (
            <MaterialIcons name="local-hospital" size={size} color={color} />
          ), 
      }}  
    />
    </Drawer.Navigator>
  );
};

export default RootNavigation