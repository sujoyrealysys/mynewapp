import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from './CustomDrawer';
import Mainstacknavigation from './Mainstacknavigation'; 
//import useAuthStore from '../../store/authStore';
//import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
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
          },
          drawerActiveTintColor: '#dae0e7ff',             // Active label/icon color
          drawerInactiveTintColor: '#ccc',              // Inactive label/icon color
          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: '600',
          }, 
        }}
    >
    <Drawer.Screen  name="MainScreen"  component={Mainstacknavigation} options={{ headerShown: true }} />     
    
    </Drawer.Navigator>
  );
};

export default RootNavigation