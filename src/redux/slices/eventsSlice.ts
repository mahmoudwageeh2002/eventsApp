import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { eventsApi } from '../../api/eventsApi';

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

interface EventsState {
  events: Event[];
  registeredEvents: Event[];
  selectedEvent: Event | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: EventsState = {
  events: [],
  registeredEvents: [],
  selectedEvent: null,
  isLoading: false,
  error: null,
};

// Async thunks for events actions
export const fetchEvents = createAsyncThunk(
  'events/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await eventsApi.getAllEvents();
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch events',
      );
    }
  },
);

export const registerForEvent = createAsyncThunk(
  'events/register',
  async (eventId: string, { rejectWithValue }) => {
    try {
      const response = await eventsApi.registerForEvent(eventId);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Registration failed',
      );
    }
  },
);

export const fetchRegisteredEvents = createAsyncThunk(
  'events/fetchRegistered',
  async (_, { rejectWithValue }) => {
    try {
      const response = await eventsApi.getRegisteredEvents();
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch registered events',
      );
    }
  },
);

export const unregisterFromEvent = createAsyncThunk(
  'events/unregister',
  async (eventId: string, { rejectWithValue }) => {
    try {
      await eventsApi.unregisterFromEvent(eventId);
      return eventId;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to unregister from event',
      );
    }
  },
);

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setSelectedEvent: (state, action: PayloadAction<Event>) => {
      state.selectedEvent = action.payload;
    },
    clearError: state => {
      state.error = null;
    },
    clearRegisteredEvents: state => {
      state.registeredEvents = [];
    },
  },
  extraReducers: builder => {
    builder
      // Fetch events cases
      .addCase(fetchEvents.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.events = action.payload;
        state.error = null;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Register for event cases
      .addCase(registerForEvent.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerForEvent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.registeredEvents.push(action.payload);
        state.error = null;
      })
      .addCase(registerForEvent.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch registered events cases
      .addCase(fetchRegisteredEvents.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRegisteredEvents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.registeredEvents = action.payload;
        state.error = null;
      })
      .addCase(fetchRegisteredEvents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Unregister from event cases
      .addCase(unregisterFromEvent.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(unregisterFromEvent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.registeredEvents = state.registeredEvents.filter(
          event => event.id !== action.payload,
        );
        state.error = null;
      })
      .addCase(unregisterFromEvent.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedEvent, clearError, clearRegisteredEvents } =
  eventsSlice.actions;
export default eventsSlice.reducer;
