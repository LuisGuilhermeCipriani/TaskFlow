import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../../pages/LoginScreen';
import CreateLogin from '../../pages/CreateLogin';

const Stack = createNativeStackNavigator();

export default function StackRoutes() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="CreateLogin" component={CreateLogin} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
