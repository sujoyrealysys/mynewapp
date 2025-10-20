 import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import DD from '../screens/dd.js';
/* import RootDrawer from "./RootDrawer";   // your bottom tabs
import PortfolioDetails from "../screens/main/HomeScreen/portfoliodetails.js";
import MoreDetailsPopular from "../screens/main/HomeScreen/MoreDetailsPopular.js";
import ViewInvestment from "../screens/main/HomeScreen/ViewInvestment.js"; */
const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
        <Stack.Screen 
          name="DD" 
          component={DD} 
          options={{ title: 'Welcome' }}
        />
         
      </Stack.Navigator>
  );
}
