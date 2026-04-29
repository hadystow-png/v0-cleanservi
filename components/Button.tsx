import React from 'react';
import {
  ActivityIndicator,
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { useApp } from '../context/AppContext';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  size = 'md',
  icon,
}: ButtonProps) {
  const { colors, flexDir } = useApp();
  const padV = size === 'sm' ? 10 : size === 'lg' ? 16 : 14;
  const padH = size === 'sm' ? 14 : size === 'lg' ? 24 : 20;
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 16 : 14;

  const baseBg =
    variant === 'primary'
      ? colors.primary.green
      : variant === 'outline'
      ? 'transparent'
      : 'transparent';
  const borderColor =
    variant === 'outline' ? colors.primary.green : 'transparent';
  const textColor =
    variant === 'primary'
      ? '#fff'
      : variant === 'outline'
      ? colors.primary.green
      : colors.text.dark;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        {
          paddingVertical: padV,
          paddingHorizontal: padH,
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: flexDir,
          gap: 8,
          backgroundColor: baseBg,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          {icon}
          <Text
            style={
              {
                fontSize,
                fontWeight: '600',
                color: textColor,
              } as TextStyle
            }
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
