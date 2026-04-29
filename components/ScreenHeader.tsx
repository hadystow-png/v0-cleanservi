import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightElement?: React.ReactNode;
  step?: number;
  totalSteps?: number;
}

export default function ScreenHeader({
  title,
  subtitle,
  onBackPress,
  rightElement,
  step,
  totalSteps,
}: ScreenHeaderProps) {
  const { colors, flexDir, textAlign, isRTL, t } = useApp();
  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        backgroundColor: colors.background.white,
      }}
    >
      <View
        style={{
          flexDirection: flexDir,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {onBackPress && (
          <TouchableOpacity
            onPress={onBackPress}
            style={{
              width: 40,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 24, color: colors.text.dark }}>
              {isRTL ? '→' : '←'}
            </Text>
          </TouchableOpacity>
        )}
        <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text.dark }}>
            {title}
          </Text>
          {!!subtitle && (
            <Text style={{ fontSize: 13, color: colors.text.gray, marginTop: 4 }}>
              {subtitle}
            </Text>
          )}
        </View>
        {rightElement}
      </View>
      {step && totalSteps && (
        <View style={{ marginTop: 16 }}>
          <View
            style={{
              height: 4,
              backgroundColor: colors.border.light,
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <View
              style={{
                height: '100%',
                width: `${(step / totalSteps) * 100}%`,
                backgroundColor: colors.primary.green,
              }}
            />
          </View>
          <Text
            style={{
              fontSize: 12,
              color: colors.text.gray,
              marginTop: 6,
              textAlign,
            }}
          >
            {t('step')} {step} {t('of')} {totalSteps}
          </Text>
        </View>
      )}
    </View>
  );
}
