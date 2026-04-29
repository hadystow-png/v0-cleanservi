import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Colors from '../constants/Colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  shadow?: boolean;
  background?: string;
}

export default function Card({
  children,
  style,
  padding = 16,
  shadow = true,
  background = Colors.background.white,
}: CardProps) {
  return (
    <View
      style={[
        styles.card,
        {
          padding,
          backgroundColor: background,
          ...(shadow && styles.shadow),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
