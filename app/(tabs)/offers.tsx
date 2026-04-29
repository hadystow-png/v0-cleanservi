import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, I18nManager } from 'react-native';
import Colors from '../../constants/Colors';

export default function OffersScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            العروض والخصومات
          </Text>
        </View>

        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Offers Screen</Text>
          <Text style={styles.placeholderSmall}>Promotions and discounts</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    marginTop: 16,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.dark,
    fontFamily: 'Cairo',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background.light,
    borderRadius: 12,
    paddingVertical: 100,
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Cairo',
  },
  placeholderSmall: {
    fontSize: 14,
    color: Colors.text.gray,
    fontFamily: 'Cairo',
    marginTop: 8,
  },
});
