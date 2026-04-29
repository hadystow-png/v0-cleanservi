import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import Colors from '../constants/Colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: ButtonProps) {
  const buttonStyleMap: Record<string, ViewStyle> = {
    primary: styles.buttonPrimary,
    outline: styles.buttonOutline,
    ghost: styles.buttonGhost,
  };

  const textStyleMap: Record<string, TextStyle> = {
    primary: styles.textPrimary,
    outline: styles.textOutline,
    ghost: styles.textGhost,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.button,
        buttonStyleMap[variant],
        disabled && styles.buttonDisabled,
        style,
      ]}
    >
      <Text style={[styles.buttonText, textStyleMap[variant]]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: Colors.primary.green,
  },
  buttonOutline: {
    borderWidth: 1.5,
    borderColor: Colors.primary.green,
    backgroundColor: 'transparent',
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  textPrimary: {
    color: 'white',
  },
  textOutline: {
    color: Colors.primary.green,
  },
  textGhost: {
    color: Colors.text.dark,
  },
});
