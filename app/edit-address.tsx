import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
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
import Card from '../components/Card';
import Button from '../components/Button';
import AppMap from '../components/AppMap';

const LABEL_OPTIONS: Array<{ key: string; icon: string }> = [
  { key: 'home_address', icon: '🏠' },
  { key: 'work', icon: '💼' },
  { key: 'family', icon: '👨‍👩‍👧' },
  { key: 'other', icon: '📍' },
];

async function reverseGeocode(lat: number, lng: number, lang: 'ar' | 'en'): Promise<string> {
  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=${lang}`,
      { headers: { 'Accept': 'application/json' } as any }
    );
    const j = await r.json();
    return (j && (j.display_name as string)) || '';
  } catch {
    return '';
  }
}

export default function EditAddressScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const {
    colors,
    t,
    flexDir,
    textAlign,
    isRTL,
    language,
    addresses,
    addAddress,
    updateAddress,
    location,
  } = useApp();

  const editing = useMemo(() => addresses.find((a) => a.id === params.id), [params.id, addresses]);

  const [lat, setLat] = useState(editing?.latitude ?? location.latitude);
  const [lng, setLng] = useState(editing?.longitude ?? location.longitude);
  const [labelKey, setLabelKey] = useState<string>(editing?.label || 'home_address');
  const [address, setAddress] = useState(editing?.address || '');
  const [details, setDetails] = useState(editing?.details || '');
  const [isDefault, setIsDefault] = useState(editing?.isDefault ?? addresses.length === 0);
  const [resolving, setResolving] = useState(false);

  // When pin moves, reverse-geocode
  useEffect(() => {
    let active = true;
    setResolving(true);
    (async () => {
      const a = await reverseGeocode(lat, lng, language);
      if (active) {
        if (a) setAddress(a);
        setResolving(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [lat, lng, language]);

  const onSave = () => {
    if (!address.trim()) return;
    if (editing) {
      updateAddress(editing.id, {
        latitude: lat,
        longitude: lng,
        label: labelKey,
        address,
        details,
        isDefault,
      });
    } else {
      addAddress({
        latitude: lat,
        longitude: lng,
        label: labelKey,
        address,
        details,
        isDefault,
      });
    }
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
      <ScreenHeader
        title={editing ? t('editAddress') : t('addAddress')}
        subtitle={t('dragPinToLocation')}
        onBackPress={() => router.back()}
      />

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ position: 'relative' }}>
          <AppMap
            latitude={lat}
            longitude={lng}
            zoom={16}
            height={300}
            borderRadius={0}
            interactive
            draggable
            onLocationChange={(la, ln) => {
              setLat(la);
              setLng(ln);
            }}
            markers={[{ id: 'pin', latitude: lat, longitude: lng, label: t('selectedLocation') }]}
          />
          {resolving && (
            <View
              style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                right: 12,
                paddingVertical: 8,
                paddingHorizontal: 12,
                backgroundColor: colors.background.white,
                borderRadius: 8,
                flexDirection: flexDir,
                gap: 8,
                alignItems: 'center',
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <ActivityIndicator size="small" color={colors.primary.green} />
              <Text style={{ fontSize: 12, color: colors.text.dark }}>
                {t('detectingLocation')}…
              </Text>
            </View>
          )}
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
          {/* Coordinates display */}
          <Card style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: flexDir, justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 11, color: colors.text.gray }}>📌 {t('coordinates')}</Text>
              <Text style={{ fontSize: 11, color: colors.text.dark, fontWeight: '600' }}>
                {lat.toFixed(5)}, {lng.toFixed(5)}
              </Text>
            </View>
          </Card>

          {/* Label selector */}
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text.dark, marginBottom: 8, textAlign }}>
            {t('addressLabel')}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {LABEL_OPTIONS.map((o) => {
              const active = labelKey === o.key;
              return (
                <TouchableOpacity
                  key={o.key}
                  onPress={() => setLabelKey(o.key)}
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 14,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: active ? colors.primary.green : colors.border.light,
                    backgroundColor: active ? colors.background.lightTeal : colors.background.white,
                    flexDirection: flexDir,
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Text style={{ fontSize: 16 }}>{o.icon}</Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: active ? colors.primary.darkGreen : colors.text.dark,
                      fontWeight: '600',
                    }}
                  >
                    {t(o.key as any)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Address text */}
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text.dark, marginBottom: 8, textAlign }}>
            {t('fullAddress')}
          </Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder={t('addressPlaceholder')}
            placeholderTextColor={colors.text.gray}
            multiline
            style={{
              borderWidth: 1,
              borderColor: colors.border.light,
              borderRadius: 10,
              padding: 12,
              minHeight: 70,
              backgroundColor: colors.background.light,
              fontSize: 13,
              color: colors.text.dark,
              textAlign,
              marginBottom: 16,
            }}
          />

          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text.dark, marginBottom: 8, textAlign }}>
            {t('detailsOptional')}
          </Text>
          <TextInput
            value={details}
            onChangeText={setDetails}
            placeholder={t('detailsPlaceholder')}
            placeholderTextColor={colors.text.gray}
            style={{
              borderWidth: 1,
              borderColor: colors.border.light,
              borderRadius: 10,
              padding: 12,
              backgroundColor: colors.background.light,
              fontSize: 13,
              color: colors.text.dark,
              textAlign,
              marginBottom: 16,
            }}
          />

          {/* Default toggle */}
          <TouchableOpacity
            onPress={() => setIsDefault((p) => !p)}
            style={{
              flexDirection: flexDir,
              alignItems: 'center',
              gap: 10,
              paddingVertical: 12,
              paddingHorizontal: 14,
              backgroundColor: colors.background.light,
              borderRadius: 10,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: isDefault ? colors.primary.green : colors.border.medium,
                backgroundColor: isDefault ? colors.primary.green : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {isDefault && <Text style={{ color: '#fff', fontSize: 14, fontWeight: '700' }}>✓</Text>}
            </View>
            <Text style={{ fontSize: 13, color: colors.text.dark, fontWeight: '600', flex: 1, textAlign }}>
              {t('setAsDefault')}
            </Text>
          </TouchableOpacity>

          <Button
            title={editing ? t('saveChanges') : t('saveAddress')}
            onPress={onSave}
            disabled={!address.trim()}
            style={{ marginBottom: 32 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
