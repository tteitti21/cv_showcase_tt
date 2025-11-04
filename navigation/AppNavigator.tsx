import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { observer } from 'mobx-react-lite';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabs from './BottomTabNavigator';
import { NavigationContextProvider } from './NavigationContext';
import { Colors } from '../constants';

const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContextProvider>
      <NavigationContainer
        theme={{
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            background: Colors.white,
          },
        }}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main" component={BottomTabs} />
        </Stack.Navigator>
      </NavigationContainer>
    </NavigationContextProvider>
  );
}

export default observer(App);
