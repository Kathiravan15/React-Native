import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import QuizScreen from '../screens/QuizScreen';
import ResultScreen from '../screens/ResultScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4B7BEC',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 20,
        },

        // ---- ANIMATIONS ----
        animation: 'fade',           // smooth fade between screens
        animationDuration: 250,      // speed
        gestureEnabled: true,        // allow swipe back
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Quiz App',
        }}
      />

      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={{
          title: 'Quiz',
          animation: 'slide_from_right',   // override: slide in
        }}
      />

      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{
          title: 'Result',
          animation: 'slide_from_bottom',  // smooth bottom popup feel
        }}
      />
    </Stack.Navigator>
  );
}
