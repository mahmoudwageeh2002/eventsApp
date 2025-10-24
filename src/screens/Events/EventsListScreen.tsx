import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';
import { AppDispatch, RootState } from '../../redux/store';
import {
  fetchEvents,
  setSelectedEvent,
  clearError,
} from '../../redux/slices/eventsSlice';
import { EventsStackParamList } from '../../navigation/MainNavigator';
import { Event } from '../../api/eventsApi';
import EventCard from '../../components/EventCard';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

type EventsListScreenProps = NativeStackScreenProps<
  EventsStackParamList,
  'EventsList'
>;

const EventsListScreen: React.FC<EventsListScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { events, isLoading, error } = useSelector(
    (state: RootState) => state.events,
  );

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error,
        position: 'top',
      });
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleRefresh = () => {
    dispatch(fetchEvents());
  };

  const handleEventPress = (event: Event) => {
    dispatch(setSelectedEvent(event));
    navigation.navigate('EventDetails', { event });
  };

  const renderEventCard = ({ item }: { item: Event }) => (
    <EventCard event={item} onPress={() => handleEventPress(item)} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No Events Found</Text>
      <Text style={styles.emptyStateSubtitle}>
        Pull down to refresh and check for new events
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        renderItem={renderEventCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={!isLoading ? renderEmptyState : null}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    ...typography.body2,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default EventsListScreen;
