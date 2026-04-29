import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';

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
  const { colors, language } = useApp();
  const handleStarPress = (star: number) => {
    if (interactive && onRatingChange) onRatingChange(star);
  };

  return (
    <View style={{ alignItems: 'center', marginVertical: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => handleStarPress(star)}
            disabled={!interactive}
            style={{ marginHorizontal: 4 }}
            activeOpacity={interactive ? 0.7 : 1}
          >
            <Text style={{ fontSize: size, color: colors.status.warning }}>
              {star <= rating ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {showLabel && (
        <Text style={{ fontSize: 13, color: colors.text.gray, marginTop: 8 }}>
          {rating === 0 ? (language === 'ar' ? 'لم يتم التقييم' : 'Not rated') : `${rating}/5`}
        </Text>
      )}
    </View>
  );
}
