import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AuthNavigator from "./AuthNavigator";
//import AppNavigator from "./AppNavigator";

export default function RootNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // later use Redux/Firebase

  return (
    <NavigationContainer>
         
      <AuthNavigator />
    </NavigationContainer>
  );
}
