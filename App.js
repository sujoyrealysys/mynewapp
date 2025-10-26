import 'react-native-gesture-handler';
import 'react-native-reanimated';
import * as React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';


import RootNavigation from "./src/navigation/mainscreennavigator/RootNavigation.js";
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <RootNavigation /> 
    </GestureHandlerRootView>
  );
}
