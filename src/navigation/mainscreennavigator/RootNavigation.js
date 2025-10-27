import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from './CustomDrawer';
import Mainstacknavigation from './Mainstacknavigation';
//import CustomDrawer from './CustomDrawer';
//import useAuthStore from '../../store/authStore';

const RootNavigation = () => {
  const Drawer = createDrawerNavigator();
  //const { currentPanel, initialized } = useAuthStore();

  // Only determine initial route after auth is initialized
  /* if (!initialized) {
    return null;
  } */

  return (
    <Drawer.Navigator  initialRouteName="MainScreen"
      screenOptions={{
        headerShown: true,          // show or hide top bar
        drawerType: 'front',        // 'front' | 'back' | 'slide'
        swipeEdgeWidth: 80,         // how far from edge user must swipe
      }}
    >
      <Drawer.Screen  name="MainScreen"  component={Mainstacknavigation} options={{ headerShown: true }} />
    </Drawer.Navigator>
  );
};

export default RootNavigation