import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  FlatList,
  I18nManager,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../constants/Colors';
import ScreenHeader from '../components/ScreenHeader';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../constants/mockData';

export default function ServicesScreen() {
  const navigation = useNavigation();

  const handleServicePress = (serviceId: string) => {
    console.log('Service selected:', serviceId);
    navigation.navigate('booking');
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const renderServiceItem = ({ item }: { item: typeof SERVICES[0] }) => (
    <View style={styles.serviceItem}>
      <ServiceCard
        {...item}
        onPress={() => handleServicePress(item.id)}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="خدماتنا"
        subtitle="اختر الخدمة التي تناسب احتياجاتك"
        onBackPress={handleBackPress}
      />
      
      <FlatList
        data={SERVICES}
        renderItem={renderServiceItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={true}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.white,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 24,
  },
  serviceItem: {
    marginBottom: 12,
  },
});
