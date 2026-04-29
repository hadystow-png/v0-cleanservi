import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useApp } from '../context/AppContext';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  padding?: number;
  shadow?: boolean;
  background?: string;
}

export default function Card({
  children,
  style,
  padding = 16,
  shadow = true,
  background,
}: CardProps) {
  const { colors, theme } = useApp();
  return (
    <View
      style={[
        {
          borderRadius: 12,
          overflow: 'hidden',
          padding,
          backgroundColor: background ?? colors.background.white,
          ...(shadow
            ? {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: theme === 'dark' ? 0.4 : 0.1,
                shadowRadius: 4,
                elevation: 3,
              }
            : {}),
        },
        style as any,
      ]}
    >
      {children}
    </View>
  );
}
