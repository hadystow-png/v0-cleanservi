import React from 'react';
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import AppMap from '../components/AppMap';

export default function AddressesScreen() {
  const router = useRouter();
  const { colors, t, flexDir, textAlign, addresses, removeAddress, setDefaultAddress } = useApp();

  const confirmDelete = (id: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined' && window.confirm(t('confirmDeleteAddress'))) {
        removeAddress(id);
      }
    } else {
      Alert.alert(t('confirmDeleteAddress'), '', [
        { text: t('cancel'), style: 'cancel' },
        { text: t('delete'), style: 'destructive', onPress: () => removeAddress(id) },
      ]);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.light }}>
      <ScreenHeader title={t('savedAddresses')} onBackPress={() => router.back()} />
      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <View style={{ height: 16 }} />
        {addresses.length === 0 ? (
          <Card style={{ alignItems: 'center', paddingVertical: 40 }}>
            <Text style={{ fontSize: 36 }}>📍</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark, marginTop: 12 }}>
              {t('noAddresses')}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 4 }}>
              {t('addFirstAddress')}
            </Text>
          </Card>
        ) : (
          addresses.map((a) => (
            <Card key={a.id} style={{ marginBottom: 12, padding: 0, overflow: 'hidden' }}>
              <AppMap
                latitude={a.latitude}
                longitude={a.longitude}
                zoom={15}
                height={140}
                borderRadius={0}
                interactive={false}
                markers={[{ id: a.id, latitude: a.latitude, longitude: a.longitude, label: t(a.label as any) || a.label }]}
              />
              <View style={{ padding: 14 }}>
                <View style={{ flexDirection: flexDir, alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark }}>
                    📍 {t(a.label as any) || a.label}
                  </Text>
                  {a.isDefault && (
                    <View
                      style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        backgroundColor: colors.primary.green,
                        borderRadius: 4,
                      }}
                    >
                      <Text style={{ fontSize: 10, color: '#fff', fontWeight: '700' }}>
                        {t('primary')}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={{ fontSize: 12, color: colors.text.gray, marginBottom: 12, textAlign }}>
                  {a.address}
                </Text>
                <View style={{ flexDirection: flexDir, gap: 8 }}>
                  {!a.isDefault && (
                    <TouchableOpacity
                      onPress={() => setDefaultAddress(a.id)}
                      style={{
                        flex: 1,
                        paddingVertical: 8,
                        borderRadius: 8,
                        backgroundColor: colors.background.lightTeal,
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 11, color: colors.primary.darkGreen, fontWeight: '700' }}>
                        {t('setAsDefault')}
                      </Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    onPress={() => router.push(`/edit-address?id=${a.id}`)}
                    style={{
                      flex: 1,
                      paddingVertical: 8,
                      borderRadius: 8,
                      backgroundColor: colors.background.lightBlue,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 11, color: colors.primary.blue, fontWeight: '700' }}>
                      ✏️ {t('edit')}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => confirmDelete(a.id)}
                    style={{
                      flex: 1,
                      paddingVertical: 8,
                      borderRadius: 8,
                      backgroundColor: colors.status.error + '20',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 11, color: colors.status.error, fontWeight: '700' }}>
                      🗑️ {t('delete')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          ))
        )}

        <Button
          title={`+ ${t('addNewAddress')}`}
          onPress={() => router.push('/edit-address')}
          style={{ marginVertical: 16, marginBottom: 32 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
