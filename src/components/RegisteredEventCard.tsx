import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Event } from '../api/eventsApi';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

interface RegisteredEventCardProps {
  event: Event;
  onPress?: () => void;
  onUnregister?: () => void;
  loading?: boolean;
}

const RegisteredEventCard: React.FC<RegisteredEventCardProps> = ({
  event,
  onPress,
  onUnregister,
  loading = false,
}) => {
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
    <Pressable style={styles.container} onPress={onPress}>
      <Image source={{ uri: event.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.eventName} numberOfLines={2}>
            {event.EventName}
          </Text>
          <TouchableOpacity
            style={styles.unregisterButton}
            onPress={onUnregister}
            disabled={loading}
          >
            <Icon name="close" size={20} color={colors.error} />
          </TouchableOpacity>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {event.title}
        </Text>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Icon name="event" size={16} color={colors.textSecondary} />
            <Text style={styles.detailText}>{formatDate(event.date)}</Text>
          </View>

          <View style={styles.detailItem}>
            <Icon name="location-on" size={16} color={colors.textSecondary} />
            <Text style={styles.detailText} numberOfLines={1}>
              {event.location}
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>{formatPrice(event.price)}</Text>
          <View style={styles.registeredBadge}>
            <Icon name="check-circle" size={16} color={colors.success} />
            <Text style={styles.registeredText}>Registered</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: colors.text,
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
    height: 150,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  eventName: {
    ...typography.h4,
    color: colors.text,
    flex: 1,
    marginRight: 8,
  },
  unregisterButton: {
    padding: 4,
    borderRadius: 20,
    backgroundColor: colors.lightGray,
  },
  title: {
    ...typography.body2,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  details: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: 'bold',
  },
  registeredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  registeredText: {
    ...typography.caption,
    color: colors.success,
    marginLeft: 4,
    fontWeight: '600',
  },
});

export default RegisteredEventCard;
