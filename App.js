import 'react-native-gesture-handler';
import 'react-native-reanimated';
import * as React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './src/navigation/mainscreennavigator/RootNavigation.js';

export default function App() {
  return (
     <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <RootNavigation />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
