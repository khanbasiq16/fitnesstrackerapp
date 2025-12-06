import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen.jsx';
import ExerciseDetailScreen from './screens/ExerciseDetailScreen.jsx';
import AddExerciseScreen from './screens/AddExerciseScreen.jsx';

import { ExerciseProvider } from './context/ExerciseContext.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ExerciseProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }} >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
          <Stack.Screen name="AddExercise" component={AddExerciseScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ExerciseProvider>
  );
}
