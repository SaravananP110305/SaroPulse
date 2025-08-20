// navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AddDonorScreen from '../screens/AddDonorScreen';
import DonorsListScreen from '../screens/DonorsListScreen';
import DonorDetailScreen from '../screens/DonorDetailScreen';
import DonorProfileScreen from '../screens/DonorProfileScreen';
import DonorsUpdateScreen from '../screens/DonorsUpdateScreen' 
import AdminDashboardScreen from '../screens/AdminDashboardScreen'

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'SaroPulse' }} />
        <Stack.Screen name="AddDonor" component={AddDonorScreen} />
        <Stack.Screen name="DonorsList" component={DonorsListScreen} />
        <Stack.Screen name="DonorDetail" component={DonorDetailScreen} />
        <Stack.Screen name="DonorProfile" component={DonorProfileScreen} />
        <Stack.Screen name="DonorsUpdate" component={DonorsUpdateScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
