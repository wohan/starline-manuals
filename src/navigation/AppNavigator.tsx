import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ModelSelectScreen } from '../screens/ModelSelectScreen';
import { GuideScreen } from '../screens/GuideScreen';
import { CommandDetailScreen } from '../screens/CommandDetailScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#f1f5f9',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen 
          name="ModelSelect" 
          component={ModelSelectScreen}
          options={{ title: 'Выбор модели' }}
        />
        <Stack.Screen 
          name="Guide" 
          component={GuideScreen}
          options={{ title: 'Инструкция' }}
        />
        <Stack.Screen 
          name="CommandDetail" 
          component={CommandDetailScreen}
          options={{ title: 'Команда' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;