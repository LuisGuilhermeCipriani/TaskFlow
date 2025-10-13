import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../../pages/LoginScreen';
import CreateLogin from '../../pages/CreateLogin';

const Stack = createNativeStackNavigator();

export default function StackRoutes() {
  return (
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }}/>
        <Stack.Screen name="CreateLogin" component={CreateLogin} options={{ title: 'Criar Conta' }}/>
      </Stack.Navigator>
  );
}
