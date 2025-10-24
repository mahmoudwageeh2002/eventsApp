import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Event } from '../api/eventsApi';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

interface EventCardProps {
  event: Event;
  onPress: () => void;
  style?: ViewStyle;
}

const EventCard: React.FC<EventCardProps> = ({ event, onPress, style }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatPrice = (price: string) => {
    const numPrice = parseFloat(price);
    return numPrice === 0 ? 'Free' : `$${numPrice.toFixed(2)}`;
  };

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: event.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {event.title}
        </Text>
        <View style={styles.dateRow}>
          <Icon name="event" size={16} color={colors.gray} />
          <Text style={styles.date}>{formatDate(event.date)}</Text>
        </View>
        <View style={styles.locationRow}>
          <Icon name="location-on" size={16} color={colors.gray} />
          <Text style={styles.location} numberOfLines={1}>
            {event.location}
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(event.price)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: 16,
  },
  title: {
    ...typography.h4,
    color: colors.text,
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  date: {
    ...typography.body2,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  location: {
    ...typography.body2,
    color: colors.textSecondary,
    marginLeft: 4,
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  price: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: 'bold',
  },
});

export default EventCard;
