import 'react-native-gesture-handler';
import * as React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from "./src/navigation/RootNavigator.js";
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <RootNavigator /> 
    </GestureHandlerRootView>
  );
}
