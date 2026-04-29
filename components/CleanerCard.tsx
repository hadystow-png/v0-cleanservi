import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  I18nManager,
} from 'react-native';
import Colors from '../constants/Colors';
import Card from './Card';

interface CleanerCardProps {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  reviews: number;
  experience: string;
  available?: boolean;
  onPress?: () => void;
  selected?: boolean;
  showAvailable?: boolean;
}

export default function CleanerCard({
  id,
  name,
  role,
  avatar,
  rating,
  reviews,
  experience,
  available = true,
  onPress,
  selected = false,
  showAvailable = false,
}: CleanerCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, selected && styles.selectedContainer]}
      activeOpacity={0.8}
    >
      <Card
        style={[
          styles.card,
          selected && { borderWidth: 2, borderColor: Colors.primary.blue },
        ]}
      >
        <View
          style={[styles.header, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}
        >
          <Image source={{ uri: avatar }} style={styles.avatar} />
          <View style={[styles.info, { alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start' }]}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.role}>{role}</Text>
          </View>
          {selected && <View style={styles.checkmark}>✓</View>}
        </View>

        <View style={styles.divider} />

        <View style={[styles.footer, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
          <View
            style={[styles.ratingBadge, { alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start' }]}
          >
            <Text style={styles.rating}>⭐ {rating}</Text>
            <Text style={styles.reviews}>({reviews} تقييم)</Text>
          </View>
          <View style={styles.experienceBadge}>
            <Text style={styles.experience}>{experience}</Text>
          </View>
        </View>

        {showAvailable && (
          <View style={[styles.availableTag, { alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start' }]}>
            <Text style={styles.availableText}>
              {available ? '✓ متاح الآن' : '✗ غير متاح'}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  selectedContainer: {
    opacity: 1,
  },
  card: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.background.light,
    marginRight: 12,
    marginLeft: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 2,
  },
  role: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary.blue,
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border.light,
    marginVertical: 12,
  },
  footer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingBadge: {
    flex: 1,
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  reviews: {
    fontSize: 11,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginTop: 2,
  },
  experienceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.background.lightTeal,
    borderRadius: 6,
  },
  experience: {
    fontSize: 11,
    color: Colors.primary.teal,
    fontWeight: '500',
    fontFamily: 'Arial',
  },
  availableTag: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
  },
  availableText: {
    fontSize: 12,
    color: Colors.status.success,
    fontWeight: '500',
    fontFamily: 'Arial',
  },
});
