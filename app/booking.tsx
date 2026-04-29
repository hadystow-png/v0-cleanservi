import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';
import CleanerCard from '../components/CleanerCard';
import AppMap from '../components/AppMap';
import { CLEANERS, SERVICES } from '../constants/mockData';

const TIME_SLOTS = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

function nextNDays(n: number) {
  const out: { iso: string; label: string; weekdayAr: string; weekdayEn: string; day: number }[] = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const dayAr = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][d.getDay()];
    const dayEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
    out.push({ iso, label: iso, weekdayAr: dayAr, weekdayEn: dayEn, day: d.getDate() });
  }
  return out;
}

export default function BookingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ service?: string }>();
  const { colors, t, flexDir, textAlign, language, isRTL, addresses, location } = useApp();

  const [step, setStep] = useState(1);
  const initialAddress = addresses.find((a) => a.isDefault) || addresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState(initialAddress?.id || '');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedCleaner, setSelectedCleaner] = useState('');

  const days = useMemo(() => nextNDays(14), []);

  const service = SERVICES.find((s) => s.id === (params.service || '1')) || SERVICES[0];
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);
  const cleaner = CLEANERS.find((c) => c.id === selectedCleaner);

  const basePrice = service.startingPrice;
  const serviceFee = 15;
  const subtotal = basePrice + serviceFee;
  const vat = +(subtotal * 0.15).toFixed(2);
  const total = +(subtotal + vat).toFixed(2);

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else router.back();
  };

  const canProceed = () => {
    if (step === 1) return !!selectedAddressId;
    if (step === 2) return !!selectedDate && !!selectedTime;
    if (step === 3) return !!selectedCleaner;
    return true;
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else router.replace('/tracking');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
      <ScreenHeader
        title={t('bookService')}
        subtitle={`${t('step')} ${step} ${t('of')} 4`}
        onBackPress={handleBack}
        step={step}
        totalSteps={4}
      />

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        {step === 1 && (
          <View style={{ paddingVertical: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark, marginBottom: 12, textAlign }}>
              {t('selectAddress')}
            </Text>

            {/* Map preview of selected address */}
            {selectedAddress && (
              <Card style={{ padding: 0, marginBottom: 12, overflow: 'hidden' }}>
                <AppMap
                  latitude={selectedAddress.latitude}
                  longitude={selectedAddress.longitude}
                  zoom={15}
                  height={160}
                  borderRadius={0}
                  markers={[
                    {
                      id: 'sel',
                      latitude: selectedAddress.latitude,
                      longitude: selectedAddress.longitude,
                      label: t(selectedAddress.label as any) || selectedAddress.label,
                    },
                  ]}
                />
              </Card>
            )}

            <View style={{ gap: 10 }}>
              {addresses.map((addr) => {
                const sel = addr.id === selectedAddressId;
                return (
                  <TouchableOpacity
                    key={addr.id}
                    onPress={() => setSelectedAddressId(addr.id)}
                    style={{
                      paddingVertical: 14,
                      paddingHorizontal: 12,
                      borderWidth: 2,
                      borderColor: sel ? colors.primary.green : colors.border.light,
                      borderRadius: 12,
                      backgroundColor: sel ? colors.background.lightTeal : colors.background.white,
                    }}
                  >
                    <View style={{ flexDirection: flexDir, alignItems: 'center', gap: 12 }}>
                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 10,
                          borderWidth: 2,
                          borderColor: sel ? colors.primary.green : colors.border.medium,
                          backgroundColor: sel ? colors.primary.green : 'transparent',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        {sel && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' }} />}
                      </View>
                      <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark, marginBottom: 2 }}>
                          📍 {t(addr.label as any) || addr.label}
                        </Text>
                        <Text style={{ fontSize: 12, color: colors.text.gray }}>{addr.address}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
              <TouchableOpacity
                onPress={() => router.push('/edit-address')}
                style={{
                  paddingVertical: 14,
                  borderWidth: 1,
                  borderStyle: 'dashed' as any,
                  borderColor: colors.primary.green,
                  borderRadius: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: colors.primary.green, fontWeight: '700', fontSize: 13 }}>
                  + {t('addNewAddress')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={{ paddingVertical: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark, marginBottom: 12, textAlign }}>
              {t('selectDate')}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, flexDirection: flexDir }}
              style={{ marginBottom: 20 }}
            >
              {days.map((d) => {
                const sel = d.iso === selectedDate;
                return (
                  <TouchableOpacity
                    key={d.iso}
                    onPress={() => setSelectedDate(d.iso)}
                    style={{
                      width: 64,
                      paddingVertical: 12,
                      borderRadius: 12,
                      backgroundColor: sel ? colors.primary.green : colors.background.light,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 11, color: sel ? '#fff' : colors.text.gray, fontWeight: '600' }}>
                      {language === 'ar' ? d.weekdayAr : d.weekdayEn}
                    </Text>
                    <Text style={{ fontSize: 18, color: sel ? '#fff' : colors.text.dark, fontWeight: '700', marginTop: 4 }}>
                      {d.day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark, marginBottom: 12, textAlign }}>
              {t('selectTime')}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {TIME_SLOTS.map((time) => {
                const sel = time === selectedTime;
                return (
                  <TouchableOpacity
                    key={time}
                    onPress={() => setSelectedTime(time)}
                    style={{
                      width: '31%',
                      paddingVertical: 14,
                      borderWidth: 1.5,
                      borderColor: sel ? colors.primary.green : colors.border.light,
                      borderRadius: 10,
                      backgroundColor: sel ? colors.primary.green : colors.background.white,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 14, fontWeight: '600', color: sel ? '#fff' : colors.text.dark }}>
                      {time}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={{ paddingVertical: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark, marginBottom: 12, textAlign }}>
              {t('selectCleaner')}
            </Text>
            {CLEANERS.map((c) => (
              <CleanerCard
                key={c.id}
                {...c}
                selected={selectedCleaner === c.id}
                onPress={() => setSelectedCleaner(c.id)}
                showAvailable
              />
            ))}
          </View>
        )}

        {step === 4 && (
          <View style={{ paddingVertical: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark, marginBottom: 12, textAlign }}>
              {t('orderSummary')}
            </Text>

            <Card style={{ marginBottom: 12 }}>
              {[
                { label: t('service'), value: language === 'ar' ? service.title : service.title },
                { label: t('selectAddress'), value: selectedAddress ? selectedAddress.address : '' },
                { label: t('date'), value: `${selectedDate} - ${selectedTime}` },
                { label: t('cleaner'), value: cleaner?.name || '' },
              ].map((row, i) => (
                <View key={i}>
                  <View style={{ flexDirection: flexDir, justifyContent: 'space-between', paddingVertical: 10 }}>
                    <Text style={{ fontSize: 12, color: colors.text.gray, fontWeight: '500' }}>
                      {row.label}
                    </Text>
                    <Text
                      style={{ fontSize: 12, color: colors.text.dark, fontWeight: '600', flex: 1, textAlign: textAlign }}
                      numberOfLines={2}
                    >
                      {row.value}
                    </Text>
                  </View>
                  {i < 3 && <View style={{ height: 1, backgroundColor: colors.border.light }} />}
                </View>
              ))}
            </Card>

            <Card>
              {[
                { label: t('basePrice'), value: basePrice },
                { label: t('serviceFee'), value: serviceFee },
                { label: t('vat'), value: vat },
              ].map((row, i) => (
                <View key={i} style={{ flexDirection: flexDir, justifyContent: 'space-between', paddingVertical: 6 }}>
                  <Text style={{ fontSize: 12, color: colors.text.gray }}>{row.label}</Text>
                  <Text style={{ fontSize: 12, color: colors.text.dark, fontWeight: '600' }}>
                    {row.value} {t('currency')}
                  </Text>
                </View>
              ))}
              <View style={{ height: 1, backgroundColor: colors.border.light, marginVertical: 8 }} />
              <View style={{ flexDirection: flexDir, justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 14, color: colors.text.dark, fontWeight: '700' }}>{t('total')}</Text>
                <Text style={{ fontSize: 16, color: colors.primary.green, fontWeight: '700' }}>
                  {total} {t('currency')}
                </Text>
              </View>
            </Card>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>

      <View
        style={{
          flexDirection: flexDir,
          paddingHorizontal: 16,
          paddingBottom: 16,
          paddingTop: 12,
          gap: 8,
          borderTopWidth: 1,
          borderTopColor: colors.border.light,
          backgroundColor: colors.background.white,
        }}
      >
        {step > 1 && (
          <Button title={t('previous')} variant="outline" onPress={() => setStep(step - 1)} style={{ flex: 1 }} />
        )}
        <Button
          title={step === 4 ? t('confirmBooking') : t('next')}
          onPress={handleNext}
          disabled={!canProceed()}
          style={{ flex: step > 1 ? 1 : undefined, minWidth: step > 1 ? undefined : 200 }}
        />
      </View>
    </SafeAreaView>
  );
}
