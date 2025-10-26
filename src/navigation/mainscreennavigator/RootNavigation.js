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
    <Drawer.Navigator
      initialRouteName="MainScreen"
      screenOptions={{
        drawerStyle: { width: '100%' },
        swipeEnabled: false, // 🚫 disables drawer swipe gesture
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <Drawer.Screen
        name="MainScreen"
        component={Mainstacknavigation}
        options={{ headerShown: false }}
      />
    </Drawer.Navigator>
  );
};

export default RootNavigation