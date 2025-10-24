import React from "react";
//import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createStackNavigator } from "@react-navigation/stack";
import Indexscreen from "../screens/auth/Index";
import SigninScreen from "../screens/auth/SigninScreen";
import SignupScreen from "../screens/auth/SignupScreen"; 
import ForgotScreen from "../screens/auth/ForgotScreen"; 

const Stack = createStackNavigator();

export default function AuthNavigator() {
  return (
    
       <Stack.Navigator>
         <Stack.Screen name="Index" component={Indexscreen} options={{ title: "Index", headerShown: false }} />
         <Stack.Screen name="Signin" component={SigninScreen} options={{ title: "Sign In" , headerShown: false}} />
         <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "Signup"}} />
        <Stack.Screen name="Forgot" component={ForgotScreen} options={{ title: "forgot Password"}} />
       
       </Stack.Navigator>
  );
}
