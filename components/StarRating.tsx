import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import Colors from '../constants/Colors';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: number;
  interactive?: boolean;
  showLabel?: boolean;
}

export default function StarRating({
  rating,
  onRatingChange,
  size = 40,
  interactive = false,
  showLabel = false,
}: StarRatingProps) {
  const handleStarPress = (star: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(star);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => handleStarPress(star)}
            disabled={!interactive}
            style={{ marginHorizontal: 4 }}
            activeOpacity={interactive ? 0.7 : 1}
          >
            <Text style={{ fontSize: size, color: Colors.status.warning }}>
              {star <= rating ? '⭐' : '☆'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {showLabel && (
        <Text style={styles.label}>
          {rating === 0 ? 'لم يتم التقييم' : `${rating}/5`}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    color: Colors.text.gray,
    marginTop: 8,
    fontFamily: 'Arial',
  },
});
