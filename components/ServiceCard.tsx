import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';
import Card from './Card';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  startingPrice: number;
  onPress: () => void;
  currency?: string;
}

export default function ServiceCard({
  title,
  description,
  image,
  startingPrice,
  onPress,
  currency,
}: ServiceCardProps) {
  const { colors, t, textAlign, isRTL } = useApp();
  const cur = currency ?? t('currency');
  return (
    <TouchableOpacity onPress={onPress} style={{ marginBottom: 16 }} activeOpacity={0.85}>
      <Card style={{ overflow: 'hidden', padding: 0 }}>
        <Image
          source={{ uri: image }}
          style={{ width: '100%', height: 140, backgroundColor: colors.background.light }}
          defaultSource={require('../assets/placeholder.png')}
        />
        <View style={{ padding: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text.dark, marginBottom: 4, textAlign }}>
            {title}
          </Text>
          <Text style={{ fontSize: 13, color: colors.text.gray, marginBottom: 12, lineHeight: 18, textAlign }}>
            {description}
          </Text>
          <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.primary.green }}>
              {t('startingFrom')} {startingPrice} {cur}
            </Text>
            <Text style={{ fontSize: 18, color: colors.primary.green }}>
              {isRTL ? '←' : '→'}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}
