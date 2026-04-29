import React from 'react';
import { FlatList, SafeAreaView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import ScreenHeader from '../components/ScreenHeader';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../constants/mockData';

export default function ServicesScreen() {
  const router = useRouter();
  const { colors, t } = useApp();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
      <ScreenHeader
        title={t('ourServices')}
        subtitle={t('selectService')}
        onBackPress={() => router.back()}
      />
      <FlatList
        data={SERVICES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 12 }}>
            <ServiceCard {...item} onPress={() => router.push(`/booking?service=${item.id}`)} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
