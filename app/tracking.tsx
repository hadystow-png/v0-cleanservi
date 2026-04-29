import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';
import Button from '../components/Button';
import AppMap from '../components/AppMap';
import { CLEANERS } from '../constants/mockData';

export default function TrackingScreen() {
  const router = useRouter();
  const { colors, t, flexDir, textAlign, isRTL, language, location, addresses } = useApp();

  const cleaner = CLEANERS[0];

  // Destination = default address (or first)
  const dest = addresses.find((a) => a.isDefault) || addresses[0];
  const destLat = dest?.latitude ?? location.latitude;
  const destLng = dest?.longitude ?? location.longitude;

  // Cleaner starts ~3km away and moves toward destination
  const startLat = destLat - 0.025;
  const startLng = destLng + 0.025;

  const [progress, setProgress] = useState(0); // 0..1

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => Math.min(p + 0.04, 1));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const cleanerLat = startLat + (destLat - startLat) * progress;
  const cleanerLng = startLng + (destLng - startLng) * progress;

  // Haversine distance (km)
  const distKm = useMemo(() => {
    const R = 6371;
    const dLat = ((destLat - cleanerLat) * Math.PI) / 180;
    const dLng = ((destLng - cleanerLng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((cleanerLat * Math.PI) / 180) *
        Math.cos((destLat * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }, [cleanerLat, cleanerLng, destLat, destLng]);

  const eta = Math.max(1, Math.round(distKm * 4)); // ~4min/km

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
      <View
        style={{
          flexDirection: flexDir,
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.light,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 22, color: colors.text.dark }}>{isRTL ? '→' : '←'}</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '700', color: colors.text.dark }}>
          {t('tracking')}
        </Text>
        <TouchableOpacity style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18 }}>🎧</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        {/* Real Map */}
        <View style={{ marginVertical: 16, borderRadius: 16, overflow: 'hidden' }}>
          <AppMap
            latitude={(cleanerLat + destLat) / 2}
            longitude={(cleanerLng + destLng) / 2}
            zoom={14}
            height={300}
            borderRadius={16}
            interactive
            showRoute={{
              from: { lat: cleanerLat, lng: cleanerLng },
              to: { lat: destLat, lng: destLng },
            }}
            markers={[
              {
                id: 'cleaner',
                latitude: cleanerLat,
                longitude: cleanerLng,
                label: cleaner.name,
                color: colors.primary.blue,
                isUser: true,
              },
              {
                id: 'dest',
                latitude: destLat,
                longitude: destLng,
                label: dest ? (dest.address) : t('yourLocation'),
                color: colors.primary.green,
              },
            ]}
          />
        </View>

        {/* ETA Info */}
        <Card style={{ padding: 0, marginBottom: 12 }}>
          <View style={{ flexDirection: flexDir, height: 96 }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 16 }}>
              <Text style={{ fontSize: 28, fontWeight: '700', color: colors.primary.green }}>
                {eta}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.gray, marginTop: 2 }}>
                {eta === 1 ? t('minute') : t('minutes')}
              </Text>
              <Text style={{ fontSize: 10, color: colors.text.gray, marginTop: 2 }}>
                {t('eta')}
              </Text>
            </View>
            <View style={{ width: 1, backgroundColor: colors.border.light }} />
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 16 }}>
              <Text style={{ fontSize: 28, fontWeight: '700', color: colors.primary.blue }}>
                {distKm.toFixed(1)}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.gray, marginTop: 2 }}>{t('km')}</Text>
              <Text style={{ fontSize: 10, color: colors.text.gray, marginTop: 2 }}>
                {t('distance')}
              </Text>
            </View>
          </View>
        </Card>

        {/* Cleaner card */}
        <Card style={{ marginBottom: 12 }}>
          <View style={{ flexDirection: flexDir, alignItems: 'center' }}>
            <Image
              source={{ uri: cleaner.avatar }}
              style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: colors.background.light }}
            />
            <View
              style={{
                flex: 1,
                marginHorizontal: 12,
                alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text.dark }}>
                {cleaner.name}
              </Text>
              <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 2 }}>
                {cleaner.role}
              </Text>
              <View style={{ flexDirection: flexDir, marginTop: 6, gap: 8, alignItems: 'center' }}>
                <Text style={{ fontSize: 12, color: colors.text.dark, fontWeight: '600' }}>
                  ⭐ {cleaner.rating}
                </Text>
                <Text style={{ fontSize: 11, color: colors.text.gray }}>
                  {cleaner.experience}
                </Text>
              </View>
            </View>
          </View>

          <View style={{ height: 1, backgroundColor: colors.border.light, marginVertical: 12 }} />

          <View style={{ flexDirection: flexDir, gap: 8 }}>
            {[
              { icon: '💬', label: t('chatWithCleaner'), onPress: () => router.push('/(tabs)/messages') },
              { icon: '📞', label: t('callCleaner'), onPress: () => {} },
              { icon: '📤', label: t('shareLocation'), onPress: () => {} },
            ].map((b) => (
              <TouchableOpacity
                key={b.label}
                onPress={b.onPress}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: colors.background.light,
                  borderRadius: 10,
                }}
              >
                <Text style={{ fontSize: 18, marginBottom: 4 }}>{b.icon}</Text>
                <Text style={{ fontSize: 10, color: colors.text.dark, fontWeight: '600' }}>
                  {b.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Button
          title={t('cancelBooking')}
          variant="outline"
          onPress={() => router.back()}
          style={{ marginVertical: 12, marginBottom: 24 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
