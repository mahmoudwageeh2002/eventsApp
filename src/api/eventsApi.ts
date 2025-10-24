import { eventsApiClient } from './apiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Event {
  id: string;
  title: string;
  date: string;
  price: string;
  image: string;
  location: string;
  EventName: string;
  Description: string;
  Speakers: string;
  Capacity: string;
  AvailableSpots: string;
}

const REGISTERED_EVENTS_KEY = 'registered_events';

export const eventsApi = {
  // Fetch all events from mockAPI
  getAllEvents: async (): Promise<Event[]> => {
    try {
      const response = await eventsApiClient.get('/events');
      return response.data;
    } catch (error: any) {
      throw new Error('Failed to fetch events: ' + error.message);
    }
  },

  // Simulate event registration (store locally since it's a mock API)
  registerForEvent: async (eventId: string): Promise<Event> => {
    try {
      // First get the event details
      const eventsResponse = await eventsApiClient.get('/events');
      const events: Event[] = eventsResponse.data;
      const event = events.find(e => e.id === eventId);

      if (!event) {
        throw new Error('Event not found');
      }

      // Get existing registered events from AsyncStorage
      const existingRegistrations = await AsyncStorage.getItem(
        REGISTERED_EVENTS_KEY,
      );
      let registeredEvents: Event[] = existingRegistrations
        ? JSON.parse(existingRegistrations)
        : [];

      // Check if already registered
      const isAlreadyRegistered = registeredEvents.some(e => e.id === eventId);
      if (isAlreadyRegistered) {
        throw new Error('Already registered for this event');
      }

      // Add the new registration
      registeredEvents.push(event);
      await AsyncStorage.setItem(
        REGISTERED_EVENTS_KEY,
        JSON.stringify(registeredEvents),
      );

      return event;
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  },

  // Get registered events from AsyncStorage
  getRegisteredEvents: async (): Promise<Event[]> => {
    try {
      const registeredEvents = await AsyncStorage.getItem(
        REGISTERED_EVENTS_KEY,
      );
      return registeredEvents ? JSON.parse(registeredEvents) : [];
    } catch (error: any) {
      throw new Error('Failed to fetch registered events: ' + error.message);
    }
  },

  // Unregister from an event
  unregisterFromEvent: async (eventId: string): Promise<void> => {
    try {
      const existingRegistrations = await AsyncStorage.getItem(
        REGISTERED_EVENTS_KEY,
      );
      if (existingRegistrations) {
        let registeredEvents: Event[] = JSON.parse(existingRegistrations);
        registeredEvents = registeredEvents.filter(e => e.id !== eventId);
        await AsyncStorage.setItem(
          REGISTERED_EVENTS_KEY,
          JSON.stringify(registeredEvents),
        );
      }
    } catch (error: any) {
      throw new Error('Failed to unregister from event: ' + error.message);
    }
  },
};
