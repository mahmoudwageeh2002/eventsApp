import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import { AppDispatch, RootState } from '../../redux/store';
import {
  fetchRegisteredEvents,
  clearError,
  clearRegisteredEvents,
  unregisterFromEvent,
} from '../../redux/slices/eventsSlice';
import { logout } from '../../redux/slices/authSlice';
import { Event } from '../../api/eventsApi';
import RegisteredEventCard from '../../components/RegisteredEventCard';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const UserDashboardScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { registeredEvents, isLoading, error } = useSelector(
    (state: RootState) => state.events,
  );

  useEffect(() => {
    dispatch(fetchRegisteredEvents());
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
    dispatch(fetchRegisteredEvents());
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          dispatch(clearRegisteredEvents());
          dispatch(logout());
          Toast.show({
            type: 'success',
            text1: 'Logged Out',
            text2: 'You have been successfully logged out.',
            position: 'top',
          });
        },
      },
    ]);
  };

  const handleUnregister = (event: Event) => {
    Alert.alert(
      'Unregister from Event',
      `Are you sure you want to unregister from "${event.EventName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unregister',
          style: 'destructive',
          onPress: () => {
            dispatch(unregisterFromEvent(event.id)).then(result => {
              if (unregisterFromEvent.fulfilled.match(result)) {
                Toast.show({
                  type: 'success',
                  text1: 'Unregistered Successfully',
                  text2: `You have been unregistered from ${event.EventName}`,
                  position: 'top',
                });
              }
            });
          },
        },
      ],
    );
  };

  const handleEventPress = (event: Event) => {
    // Show event info in toast
    Toast.show({
      type: 'info',
      text1: event.EventName,
      text2: `Event date: ${new Date(event.date).toLocaleDateString()}`,
      position: 'top',
    });
  };

  const renderEventCard = ({ item }: { item: Event }) => (
    <RegisteredEventCard
      event={item}
      onPress={() => handleEventPress(item)}
      onUnregister={() => handleUnregister(item)}
      loading={isLoading}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="event-available" size={64} color={colors.lightGray} />
      <Text style={styles.emptyStateTitle}>No Registered Events</Text>
      <Text style={styles.emptyStateSubtitle}>
        You haven't registered for any events yet.{'\n'}
        Check out the Events tab to find interesting events to attend!
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Icon name="person" size={40} color={colors.white} />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userEmail}>
            {user?.email || 'user@example.com'}
          </Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{registeredEvents.length}</Text>
          <Text style={styles.statLabel}>Registered Events</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Events</Text>
        <Text style={styles.sectionSubtitle}>Events you've registered for</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={registeredEvents}
        renderItem={renderEventCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={!isLoading ? renderEmptyState : null}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.bottomContainer}>
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="outline"
          style={styles.logoutButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    paddingBottom: 32,
    flexGrow: 1,
  },
  headerContainer: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    marginBottom: 8,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.h4,
    color: colors.text,
    marginBottom: 2,
  },
  userEmail: {
    ...typography.body2,
    color: colors.textSecondary,
  },
  statsContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h2,
    color: colors.primary,
    fontWeight: 'bold',
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionHeader: {
    marginBottom: 8,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text,
    marginBottom: 2,
  },
  sectionSubtitle: {
    ...typography.body2,
    color: colors.textSecondary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyStateTitle: {
    ...typography.h3,
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    ...typography.body2,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  bottomContainer: {
    padding: 20,
    paddingTop: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  logoutButton: {
    width: '100%',
  },
});

export default UserDashboardScreen;
