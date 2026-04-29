import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  I18nManager,
} from 'react-native';
import Colors from '../constants/Colors';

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
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {onBackPress && (
          <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
            <Text style={styles.backText}>{I18nManager.isRTL ? '→' : '←'}</Text>
          </TouchableOpacity>
        )}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {rightElement}
      </View>
      {step && totalSteps && (
        <View style={styles.stepContainer}>
          <Text style={styles.stepText}>
            {step} من {totalSteps}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.background.white,
  },
  header: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: I18nManager.isRTL ? 0 : 8,
    marginLeft: I18nManager.isRTL ? 8 : 0,
  },
  backText: {
    fontSize: 24,
    color: Colors.text.dark,
  },
  titleContainer: {
    flex: 1,
    alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 13,
    color: Colors.text.gray,
    marginTop: 4,
    fontFamily: 'Arial',
  },
  stepContainer: {
    marginTop: 16,
  },
  stepText: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
});
