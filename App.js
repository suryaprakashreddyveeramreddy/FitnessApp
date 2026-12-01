import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AddActivity from './screens/AddActivity';
import ActivityHistory from './screens/ActivityHistory';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{
        headerTitle: 'Fitness - Daily Fitness Tracker'
      }}>
        <Tab.Screen name="Add Activity" component={AddActivity} />
        <Tab.Screen name="Activity History" component={ActivityHistory} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
