import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import { AppDispatch, RootState } from '../../redux/store';
import { registerForEvent, clearError } from '../../redux/slices/eventsSlice';
import { EventsStackParamList } from '../../navigation/MainNavigator';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

type EventDetailsScreenProps = NativeStackScreenProps<
  EventsStackParamList,
  'EventDetails'
>;

const { width } = Dimensions.get('window');

const DetailRow: React.FC<{ icon: string; title: string; content: string }> = ({
  icon,
  title,
  content,
}) => (
  <View style={styles.detailRow}>
    <Icon name={icon} size={24} color={colors.primary} />
    <View style={styles.detailContent}>
      <Text style={styles.detailTitle}>{title}</Text>
      <Text style={styles.detailText}>{content}</Text>
    </View>
  </View>
);

const EventDetailsScreen: React.FC<EventDetailsScreenProps> = ({ route }) => {
  const { event } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error, registeredEvents } = useSelector(
    (state: RootState) => state.events,
  );

  const isRegistered = registeredEvents.some(e => e.id === event.id);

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatPrice = (price: string) => {
    const numPrice = parseFloat(price);
    return numPrice === 0 ? 'Free Event' : `$${numPrice.toFixed(2)}`;
  };

  const handleRegister = () => {
    if (isRegistered) {
      Toast.show({
        type: 'info',
        text1: 'Already Registered',
        text2: 'You are already registered for this event.',
        position: 'top',
      });
      return;
    }

    Alert.alert(
      'Confirm Registration',
      `Are you sure you want to register for "${event.EventName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Register',
          onPress: () => {
            dispatch(registerForEvent(event.id)).then(result => {
              if (registerForEvent.fulfilled.match(result)) {
                Toast.show({
                  type: 'success',
                  text1: 'Registration Successful!',
                  text2: `You have successfully registered for ${event.EventName}`,
                  position: 'top',
                });
              }
            });
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <Image source={{ uri: event.image }} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.eventName}>{event.EventName}</Text>
          <Text style={styles.title}>{event.title}</Text>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>{formatPrice(event.price)}</Text>
          </View>

          <DetailRow
            icon="event"
            title="Date & Time"
            content={`${formatDate(event.date)} at ${formatTime(event.date)}`}
          />

          <DetailRow
            icon="location-on"
            title="Location"
            content={event.location}
          />

          <DetailRow icon="mic" title="Speakers" content={event.Speakers} />

          <DetailRow
            icon="people"
            title="Capacity"
            content={`${parseInt(
              event.Capacity,
              10,
            ).toLocaleString()} attendees`}
          />

          <DetailRow
            icon="event-available"
            title="Available Spots"
            content={`${parseInt(
              event.AvailableSpots,
              10,
            ).toLocaleString()} spots remaining`}
          />

          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>About This Event</Text>
            <Text style={styles.description}>{event.Description}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Button
          title={isRegistered ? 'Already Registered' : 'Register for Event'}
          onPress={handleRegister}
          loading={isLoading}
          disabled={isRegistered}
          variant={isRegistered ? 'secondary' : 'primary'}
          style={styles.registerButton}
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
  scrollView: {
    flex: 1,
  },
  image: {
    width: width,
    height: 250,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: 20,
  },
  eventName: {
    ...typography.h2,
    color: colors.text,
    marginBottom: 4,
  },
  title: {
    ...typography.body1,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  priceContainer: {
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  price: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: 'bold',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  detailContent: {
    flex: 1,
    marginLeft: 12,
  },
  detailTitle: {
    ...typography.body2,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: 2,
  },
  detailText: {
    ...typography.body1,
    color: colors.text,
  },
  descriptionSection: {
    marginTop: 8,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text,
    marginBottom: 12,
  },
  description: {
    ...typography.body1,
    color: colors.text,
    lineHeight: 24,
  },
  bottomContainer: {
    padding: 20,
    paddingTop: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  registerButton: {
    width: '100%',
  },
});

export default EventDetailsScreen;
