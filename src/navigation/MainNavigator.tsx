import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import EventsListScreen from '../screens/Events/EventsListScreen';
import EventDetailsScreen from '../screens/Events/EventDetailsScreen';
import UserDashboardScreen from '../screens/Dashboard/UserDashboardScreen';
import { Event } from '../api/eventsApi';

export type EventsStackParamList = {
  EventsList: undefined;
  EventDetails: { event: Event };
};

export type MainTabParamList = {
  Events: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const EventsStack = createNativeStackNavigator<EventsStackParamList>();

const EventsNavigator: React.FC = () => {
  return (
    <EventsStack.Navigator>
      <EventsStack.Screen
        name="EventsList"
        component={EventsListScreen}
        options={{ title: 'Events' }}
      />
      <EventsStack.Screen
        name="EventDetails"
        component={EventDetailsScreen}
        options={{ title: 'Event Details' }}
      />
    </EventsStack.Navigator>
  );
};

const getTabBarIcon = (route: any, color: string, size: number) => {
  let iconName: string;

  if (route.name === 'Events') {
    iconName = 'event';
  } else if (route.name === 'Profile') {
    iconName = 'person';
  } else {
    iconName = 'help';
  }

  return <Icon name={iconName} size={size} color={color} />;
};

const MainNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => getTabBarIcon(route, color, size),
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Events"
        component={EventsNavigator}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Profile"
        component={UserDashboardScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
