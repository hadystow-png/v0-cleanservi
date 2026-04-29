import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import ServiceCard from '../../components/ServiceCard';
import CleanerCard from '../../components/CleanerCard';
import AppMap, { MapMarker } from '../../components/AppMap';
import { SERVICES, CLEANERS, USER_PROFILE } from '../../constants/mockData';

const CATEGORY_KEYS: Array<{ key: 'all' | 'homes' | 'offices' | 'furniture' | 'others'; icon: string }> = [
  { key: 'all', icon: '✨' },
  { key: 'homes', icon: '🏠' },
  { key: 'offices', icon: '🏢' },
  { key: 'furniture', icon: '🛋️' },
  { key: 'others', icon: '🧽' },
];

export default function HomeScreen() {
  const router = useRouter();
  const {
    colors,
    t,
    flexDir,
    textAlign,
    isRTL,
    location,
    locationLoading,
    locationError,
    requestLocation,
    addresses,
  } = useApp();

  const [selectedCleaner, setSelectedCleaner] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | 'homes' | 'offices' | 'furniture' | 'others'>('all');

  const handleServicePress = (serviceId: string) => {
    router.push(`/booking?service=${serviceId}`);
  };

  // Build map markers: user + nearby cleaners (synthetic offsets if no real positions)
  const markers: MapMarker[] = useMemo(() => {
    const list: MapMarker[] = [
      {
        id: 'me',
        latitude: location.latitude,
        longitude: location.longitude,
        isUser: true,
        label: t('yourLocation'),
      },
    ];
    CLEANERS.forEach((c, i) => {
      list.push({
        id: c.id,
        latitude: location.latitude + (i + 1) * 0.004 * (i % 2 === 0 ? 1 : -1),
        longitude: location.longitude + (i + 1) * 0.005 * (i % 2 === 0 ? -1 : 1),
        label: c.name,
        color: colors.primary.green,
      });
    });
    return list;
  }, [location.latitude, location.longitude, colors.primary.green, t]);

  const userName = USER_PROFILE.name.split(' ')[0];
  const greeting = `${t('hello')}، ${userName} 👋`;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: flexDir, alignItems: 'center' }}>
            <Image
              source={{ uri: USER_PROFILE.avatar }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                marginHorizontal: 12,
                backgroundColor: colors.background.light,
              }}
            />
            <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.dark, marginBottom: 2 }}>
                {greeting}
              </Text>
              <Text style={{ fontSize: 12, color: colors.text.gray }}>
                {t('howCanWeHelp')}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/messages')}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.background.light,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 18 }}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search */}
        <View
          style={{
            flexDirection: flexDir,
            alignItems: 'center',
            backgroundColor: colors.background.light,
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 4,
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 16, marginHorizontal: 6, color: colors.text.gray }}>🔍</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t('searchService')}
            placeholderTextColor={colors.text.gray}
            style={{
              flex: 1,
              paddingVertical: 10,
              color: colors.text.dark,
              fontSize: 13,
              textAlign,
            }}
          />
        </View>

        {/* Categories chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 4, gap: 8, flexDirection: flexDir }}
          style={{ marginBottom: 12 }}
        >
          {CATEGORY_KEYS.map((c) => {
            const active = category === c.key;
            return (
              <TouchableOpacity
                key={c.key}
                onPress={() => setCategory(c.key)}
                style={{
                  flexDirection: flexDir,
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  backgroundColor: active ? colors.primary.green : colors.background.light,
                  borderRadius: 20,
                }}
              >
                <Text style={{ fontSize: 14 }}>{c.icon}</Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: active ? '#fff' : colors.text.dark,
                    fontWeight: '600',
                  }}
                >
                  {t(c.key)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Real Map */}
        <Card style={{ marginBottom: 16, overflow: 'hidden' }} shadow padding={0}>
          <View
            style={{
              flexDirection: flexDir,
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
          >
            <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
              <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text.dark }}>
                📍 {t('yourLocation')}
              </Text>
              <Text
                style={{ fontSize: 11, color: colors.text.gray, marginTop: 2 }}
                numberOfLines={1}
              >
                {locationLoading
                  ? t('detectingLocation')
                  : locationError
                  ? t('locationDenied')
                  : location.address || `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => requestLocation()}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 6,
                backgroundColor: colors.primary.green,
                borderRadius: 8,
                flexDirection: flexDir,
                alignItems: 'center',
                gap: 4,
              }}
            >
              {locationLoading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={{ fontSize: 12 }}>🎯</Text>
              )}
              <Text style={{ fontSize: 11, color: '#fff', fontWeight: '600' }}>
                {t('centerOnMe')}
              </Text>
            </TouchableOpacity>
          </View>
          <AppMap
            latitude={location.latitude}
            longitude={location.longitude}
            zoom={14}
            markers={markers}
            height={200}
            borderRadius={0}
          />
        </Card>

        {/* Saved address quick row */}
        {addresses.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 4, flexDirection: flexDir }}
            style={{ marginBottom: 16 }}
          >
            {addresses.map((a) => (
              <TouchableOpacity
                key={a.id}
                onPress={() => router.push('/addresses')}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  backgroundColor: colors.background.lightTeal,
                  borderRadius: 10,
                  minWidth: 140,
                  alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
                }}
              >
                <Text style={{ fontSize: 12, color: colors.primary.darkGreen, fontWeight: '700' }}>
                  📍 {t(a.label as any) || a.label}
                </Text>
                <Text style={{ fontSize: 10, color: colors.text.gray, marginTop: 2 }} numberOfLines={1}>
                  {a.address}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => router.push('/edit-address')}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 10,
                backgroundColor: colors.background.light,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: colors.border.medium,
                borderStyle: 'dashed' as any,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 12, color: colors.primary.green, fontWeight: '600' }}>
                + {t('addNewAddress')}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        )}

        {/* Services Section */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: flexDir, justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.dark }}>
              {t('ourServices')}
            </Text>
            <TouchableOpacity onPress={() => router.push('/services')}>
              <Text style={{ fontSize: 13, color: colors.primary.green, fontWeight: '600' }}>
                {t('viewAll')}
              </Text>
            </TouchableOpacity>
          </View>
          <View>
            {SERVICES.slice(0, 2).map((service) => (
              <ServiceCard key={service.id} {...service} onPress={() => handleServicePress(service.id)} />
            ))}
          </View>
        </View>

        {/* Cleaners Section */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: flexDir, justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.dark }}>
              {t('nearbyCleaners')}
            </Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 13, color: colors.primary.green, fontWeight: '600' }}>
                {t('viewAll')}
              </Text>
            </TouchableOpacity>
          </View>
          {CLEANERS.map((cleaner) => (
            <CleanerCard
              key={cleaner.id}
              {...cleaner}
              selected={selectedCleaner === cleaner.id}
              onPress={() => setSelectedCleaner(cleaner.id)}
              showAvailable
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
