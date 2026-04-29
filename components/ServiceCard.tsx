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
  id,
  title,
  description,
  image,
  startingPrice,
  onPress,
  currency = 'ر.س',
}: ServiceCardProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.8}>
      <Card style={styles.card}>
        <Image
          source={{ uri: image }}
          style={styles.image}
          defaultSource={require('../assets/placeholder.png')}
        />
        <View style={styles.content}>
          <Text style={[styles.title, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            {title}
          </Text>
          <Text style={[styles.description, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            {description}
          </Text>
          <View style={styles.footer}>
            <Text style={styles.price}>
              ابتداءً من {startingPrice} {currency}
            </Text>
            <Text style={styles.arrow}>{I18nManager.isRTL ? '←' : '→'}</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: Colors.background.light,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginBottom: 12,
    lineHeight: 18,
  },
  footer: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary.green,
    fontFamily: 'Arial',
  },
  arrow: {
    fontSize: 18,
    color: Colors.primary.green,
  },
});
