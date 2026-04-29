import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';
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
  const { colors, flexDir, textAlign, language } = useApp();
  const reviewLabel = language === 'ar' ? `(${reviews} تقييم)` : `(${reviews} reviews)`;
  const availableText = language === 'ar'
    ? (available ? '✓ متاح الآن' : '✗ غير متاح')
    : (available ? '✓ Available now' : '✗ Unavailable');

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{ marginBottom: 12 }}
      activeOpacity={0.85}
    >
      <Card
        style={{
          paddingVertical: 16,
          paddingHorizontal: 16,
          borderWidth: selected ? 2 : 0,
          borderColor: selected ? colors.primary.blue : 'transparent',
        }}
      >
        <View style={{ flexDirection: flexDir, alignItems: 'center', marginBottom: 12 }}>
          <Image
            source={{ uri: avatar }}
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: colors.background.light,
              marginHorizontal: 12,
            }}
          />
          <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
            <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text.dark, marginBottom: 2 }}>
              {name}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.gray }}>{role}</Text>
          </View>
          {selected && (
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: colors.primary.blue,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>✓</Text>
            </View>
          )}
        </View>

        <View style={{ height: 1, backgroundColor: colors.border.light, marginVertical: 8 }} />

        <View style={{ flexDirection: flexDir, justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.dark }}>
              ⭐ {rating}
            </Text>
            <Text style={{ fontSize: 11, color: colors.text.gray, marginTop: 2 }}>
              {reviewLabel}
            </Text>
          </View>
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
              backgroundColor: colors.background.lightTeal,
              borderRadius: 6,
            }}
          >
            <Text style={{ fontSize: 11, color: colors.primary.teal, fontWeight: '500' }}>
              {experience}
            </Text>
          </View>
        </View>

        {showAvailable && (
          <View
            style={{
              marginTop: 8,
              paddingTop: 8,
              borderTopWidth: 1,
              borderTopColor: colors.border.light,
              alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
            }}
          >
            <Text style={{ fontSize: 12, color: available ? colors.status.success : colors.status.error, fontWeight: '500' }}>
              {availableText}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}
