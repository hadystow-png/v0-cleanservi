import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { CLEANERS, SERVICES } from '../../constants/mockData';

type Status = 'upcoming' | 'completed' | 'cancelled';

interface BookingItem {
  id: string;
  serviceTitleAr: string;
  serviceTitleEn: string;
  cleanerId: string;
  date: string;
  time: string;
  status: Status;
  price: number;
  address: string;
}

const BOOKINGS: BookingItem[] = [
  {
    id: 'B-1042',
    serviceTitleAr: 'تنظيف منازل',
    serviceTitleEn: 'Home Cleaning',
    cleanerId: 'c1',
    date: '2026-04-30',
    time: '10:00',
    status: 'upcoming',
    price: 172.5,
    address: 'حي الياسمين، الرياض',
  },
  {
    id: 'B-1041',
    serviceTitleAr: 'تنظيف عميق',
    serviceTitleEn: 'Deep Cleaning',
    cleanerId: 'c2',
    date: '2026-05-02',
    time: '14:00',
    status: 'upcoming',
    price: 240,
    address: 'حي العليا، الرياض',
  },
  {
    id: 'B-1037',
    serviceTitleAr: 'تنظيف الكنب',
    serviceTitleEn: 'Sofa Cleaning',
    cleanerId: 'c1',
    date: '2026-04-22',
    time: '12:00',
    status: 'completed',
    price: 138,
    address: 'حي الروضة، الرياض',
  },
  {
    id: 'B-1029',
    serviceTitleAr: 'تنظيف المطابخ',
    serviceTitleEn: 'Kitchen Cleaning',
    cleanerId: 'c3',
    date: '2026-04-12',
    time: '09:00',
    status: 'cancelled',
    price: 126.5,
    address: 'حي الرحمانية، الرياض',
  },
];

export default function BookingsTabScreen() {
  const router = useRouter();
  const { colors, t, flexDir, textAlign, language, isRTL } = useApp();
  const [tab, setTab] = useState<Status>('upcoming');

  const filtered = BOOKINGS.filter((b) => b.status === tab);

  const statusColor = (s: Status) =>
    s === 'upcoming' ? colors.primary.blue : s === 'completed' ? colors.status.success : colors.status.error;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.light }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }}>
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.dark, textAlign }}>
            {t('myBookings')}
          </Text>
        </View>

        {/* Tabs */}
        <View
          style={{
            flexDirection: flexDir,
            backgroundColor: colors.background.white,
            borderRadius: 12,
            padding: 4,
            marginBottom: 16,
          }}
        >
          {(['upcoming', 'completed', 'cancelled'] as Status[]).map((s) => {
            const active = tab === s;
            return (
              <TouchableOpacity
                key={s}
                onPress={() => setTab(s)}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: 8,
                  backgroundColor: active ? colors.primary.green : 'transparent',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '700', color: active ? '#fff' : colors.text.gray }}>
                  {t(s)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {filtered.length === 0 ? (
          <Card style={{ paddingVertical: 60, alignItems: 'center' }}>
            <Text style={{ fontSize: 36 }}>📋</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark, marginTop: 12 }}>
              {t('noBookings')}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 4, textAlign: 'center' }}>
              {t('noBookingsDesc')}
            </Text>
            <Button
              title={t('bookNow')}
              onPress={() => router.push('/services')}
              style={{ marginTop: 16, paddingHorizontal: 32 }}
            />
          </Card>
        ) : (
          filtered.map((b) => {
            const cleaner = CLEANERS.find((c) => c.id === b.cleanerId);
            const title = language === 'ar' ? b.serviceTitleAr : b.serviceTitleEn;
            return (
              <Card key={b.id} style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: flexDir, justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark }}>
                    {title}
                  </Text>
                  <View
                    style={{
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      backgroundColor: statusColor(b.status) + '20',
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ fontSize: 10, fontWeight: '700', color: statusColor(b.status) }}>
                      {t(b.status === 'upcoming' ? 'confirmed' : b.status)}
                    </Text>
                  </View>
                </View>

                {cleaner && (
                  <View style={{ flexDirection: flexDir, alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <Image
                      source={{ uri: cleaner.avatar }}
                      style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.background.light }}
                    />
                    <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
                      <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text.dark }}>
                        {cleaner.name}
                      </Text>
                      <Text style={{ fontSize: 10, color: colors.text.gray }}>⭐ {cleaner.rating}</Text>
                    </View>
                  </View>
                )}

                <View style={{ height: 1, backgroundColor: colors.border.light, marginBottom: 12 }} />

                <View style={{ gap: 6 }}>
                  <View style={{ flexDirection: flexDir, justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 11, color: colors.text.gray }}>📅 {t('date')}</Text>
                    <Text style={{ fontSize: 11, color: colors.text.dark, fontWeight: '600' }}>
                      {b.date} - {b.time}
                    </Text>
                  </View>
                  <View style={{ flexDirection: flexDir, justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 11, color: colors.text.gray }}>📍 {t('selectAddress')}</Text>
                    <Text style={{ fontSize: 11, color: colors.text.dark, fontWeight: '600' }} numberOfLines={1}>
                      {b.address}
                    </Text>
                  </View>
                  <View style={{ flexDirection: flexDir, justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 11, color: colors.text.gray }}>💰 {t('total')}</Text>
                    <Text style={{ fontSize: 13, color: colors.primary.green, fontWeight: '700' }}>
                      {b.price} {t('currency')}
                    </Text>
                  </View>
                </View>

                {b.status === 'upcoming' && (
                  <View style={{ flexDirection: flexDir, gap: 8, marginTop: 12 }}>
                    <Button title={t('tracking')} size="sm" onPress={() => router.push('/tracking')} style={{ flex: 1 }} />
                    <Button title={t('cancelBooking')} size="sm" variant="outline" onPress={() => {}} style={{ flex: 1 }} />
                  </View>
                )}
                {b.status === 'completed' && (
                  <Button
                    title={t('rateService')}
                    size="sm"
                    onPress={() => router.push('/rating')}
                    style={{ marginTop: 12 }}
                  />
                )}
              </Card>
            );
          })
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
