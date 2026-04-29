import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { USER_PROFILE, PAYMENT_METHODS } from '../../constants/mockData';

export default function ProfileScreen() {
  const router = useRouter();
  const {
    colors,
    t,
    flexDir,
    textAlign,
    isRTL,
    theme,
    toggleTheme,
    language,
    setLanguage,
    addresses,
  } = useApp();

  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const settingsItems = [
    {
      icon: '💳',
      title: t('paymentMethods'),
      subtitle: t('paymentMethodsDesc'),
      onPress: () => {},
    },
    {
      icon: '📦',
      title: t('orderHistory'),
      subtitle: t('orderHistoryDesc'),
      onPress: () => router.push('/(tabs)/bookings'),
    },
    {
      icon: '🎁',
      title: t('offersDiscounts'),
      subtitle: t('offersDescDesc'),
      onPress: () => router.push('/(tabs)/offers'),
    },
    {
      icon: '⚙️',
      title: t('settings'),
      subtitle: t('settingsDesc'),
      onPress: () => {},
    },
    {
      icon: '🎧',
      title: t('helpSupport'),
      subtitle: t('helpSupportDesc'),
      onPress: () => {},
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.light }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.dark, textAlign }}>
            {t('profile')}
          </Text>
          <Text style={{ fontSize: 12, color: colors.text.gray, textAlign, marginTop: 4 }}>
            {t('profileSubtitle')}
          </Text>
        </View>

        {/* User Card */}
        <Card style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: flexDir, alignItems: 'center', marginBottom: 12 }}>
            <Image
              source={{ uri: USER_PROFILE.avatar }}
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: colors.background.light,
              }}
            />
            <View
              style={{
                flex: 1,
                marginHorizontal: 12,
                alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
              }}
            >
              <View style={{ flexDirection: flexDir, alignItems: 'center', gap: 4 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark }}>
                  {USER_PROFILE.name}
                </Text>
                {USER_PROFILE.verified && (
                  <Text style={{ color: colors.primary.green, fontSize: 14 }}>✓</Text>
                )}
              </View>
              <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 2 }}>
                {USER_PROFILE.phone}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.gray }}>{USER_PROFILE.email}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={{
              flexDirection: flexDir,
              alignItems: 'center',
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: colors.border.light,
              gap: 6,
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 14 }}>✏️</Text>
            <Text style={{ fontSize: 13, color: colors.primary.green, fontWeight: '600' }}>
              {t('editProfile')}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Premium Membership */}
        <Card
          style={{
            marginBottom: 16,
            backgroundColor: colors.background.lightTeal,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary.green,
          }}
        >
          <View style={{ flexDirection: flexDir, alignItems: 'center' }}>
            <Text style={{ fontSize: 28 }}>⭐</Text>
            <View
              style={{
                flex: 1,
                marginHorizontal: 12,
                alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark, marginBottom: 2 }}>
                {t('premiumMembership')}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.gray }}>{t('premiumDescription')}</Text>
            </View>
          </View>
        </Card>

        {/* Saved Addresses */}
        <View style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: flexDir, justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text.dark }}>
              {t('savedAddresses')} ({addresses.length})
            </Text>
            <TouchableOpacity onPress={() => router.push('/addresses')}>
              <Text style={{ fontSize: 12, color: colors.primary.green, fontWeight: '600' }}>
                {t('viewAll')}
              </Text>
            </TouchableOpacity>
          </View>
          <Card style={{ padding: 0 }}>
            {addresses.slice(0, 2).map((addr, idx) => (
              <TouchableOpacity
                key={addr.id}
                onPress={() => router.push(`/edit-address?id=${addr.id}`)}
                style={{
                  flexDirection: flexDir,
                  alignItems: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderBottomWidth: idx < Math.min(addresses.length, 2) - 1 ? 1 : 0,
                  borderBottomColor: colors.border.light,
                  gap: 12,
                }}
              >
                <Text style={{ fontSize: 18 }}>📍</Text>
                <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
                  <View style={{ flexDirection: flexDir, alignItems: 'center', gap: 6 }}>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text.dark }}>
                      {t(addr.label as any) || addr.label}
                    </Text>
                    {addr.isDefault && (
                      <View
                        style={{
                          paddingHorizontal: 6,
                          paddingVertical: 2,
                          backgroundColor: colors.primary.green,
                          borderRadius: 4,
                        }}
                      >
                        <Text style={{ fontSize: 9, color: '#fff', fontWeight: '700' }}>
                          {t('primary')}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={{ fontSize: 11, color: colors.text.gray, marginTop: 2 }} numberOfLines={1}>
                    {addr.address}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={() => router.push('/edit-address')}
              style={{
                flexDirection: flexDir,
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderTopWidth: 1,
                borderTopColor: colors.border.light,
                gap: 8,
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 16, color: colors.primary.green }}>+</Text>
              <Text style={{ fontSize: 12, color: colors.primary.green, fontWeight: '600' }}>
                {t('addNewAddress')}
              </Text>
            </TouchableOpacity>
          </Card>
        </View>

        {/* Payment Methods */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text.dark, textAlign, marginBottom: 8 }}>
            {t('paymentMethods')}
          </Text>
          <Card style={{ padding: 0 }}>
            {PAYMENT_METHODS.slice(0, 3).map((method, idx) => (
              <View
                key={method.id}
                style={{
                  flexDirection: flexDir,
                  alignItems: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  gap: 12,
                  borderBottomWidth: idx < 2 ? 1 : 0,
                  borderBottomColor: colors.border.light,
                }}
              >
                <View
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    borderWidth: 2,
                    borderColor: method.selected ? colors.primary.green : colors.border.medium,
                    backgroundColor: method.selected ? colors.primary.green : 'transparent',
                  }}
                />
                <Text style={{ fontSize: 13, color: colors.text.dark, fontWeight: '500', flex: 1, textAlign }}>
                  {method.name}
                </Text>
              </View>
            ))}
          </Card>
        </View>

        {/* Settings & Theme & Language */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text.dark, textAlign, marginBottom: 8 }}>
            {t('settings')}
          </Text>
          <Card style={{ padding: 0 }}>
            {/* Notifications */}
            <View
              style={{
                flexDirection: flexDir,
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                gap: 12,
              }}
            >
              <Text style={{ fontSize: 20 }}>🔔</Text>
              <Text style={{ flex: 1, fontSize: 13, color: colors.text.dark, fontWeight: '500', textAlign }}>
                {t('notifications')}
              </Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.border.light, true: colors.primary.green }}
                thumbColor="#fff"
              />
            </View>
            <View style={{ height: 1, backgroundColor: colors.border.light }} />
            {/* Dark Mode */}
            <View
              style={{
                flexDirection: flexDir,
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                gap: 12,
              }}
            >
              <Text style={{ fontSize: 20 }}>{theme === 'dark' ? '🌙' : '☀️'}</Text>
              <Text style={{ flex: 1, fontSize: 13, color: colors.text.dark, fontWeight: '500', textAlign }}>
                {theme === 'dark' ? t('darkMode') : t('lightMode')}
              </Text>
              <Switch
                value={theme === 'dark'}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border.light, true: colors.primary.green }}
                thumbColor="#fff"
              />
            </View>
            <View style={{ height: 1, backgroundColor: colors.border.light }} />
            {/* Language */}
            <View
              style={{
                flexDirection: flexDir,
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                gap: 12,
              }}
            >
              <Text style={{ fontSize: 20 }}>🌐</Text>
              <Text style={{ flex: 1, fontSize: 13, color: colors.text.dark, fontWeight: '500', textAlign }}>
                {t('language')}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  backgroundColor: colors.background.light,
                  borderRadius: 8,
                  padding: 2,
                }}
              >
                <TouchableOpacity
                  onPress={() => setLanguage('ar')}
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    backgroundColor: language === 'ar' ? colors.primary.green : 'transparent',
                    borderRadius: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '700',
                      color: language === 'ar' ? '#fff' : colors.text.dark,
                    }}
                  >
                    عربي
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setLanguage('en')}
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    backgroundColor: language === 'en' ? colors.primary.green : 'transparent',
                    borderRadius: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '700',
                      color: language === 'en' ? '#fff' : colors.text.dark,
                    }}
                  >
                    EN
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* Other settings list */}
            {settingsItems.map((item) => (
              <React.Fragment key={item.title}>
                <View style={{ height: 1, backgroundColor: colors.border.light }} />
                <TouchableOpacity
                  onPress={item.onPress}
                  style={{
                    flexDirection: flexDir,
                    alignItems: 'center',
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    gap: 12,
                  }}
                >
                  <Text style={{ fontSize: 20 }}>{item.icon}</Text>
                  <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
                    <Text style={{ fontSize: 13, color: colors.text.dark, fontWeight: '600' }}>
                      {item.title}
                    </Text>
                    <Text style={{ fontSize: 10, color: colors.text.gray, marginTop: 2 }}>
                      {item.subtitle}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 14, color: colors.text.gray }}>
                    {isRTL ? '←' : '→'}
                  </Text>
                </TouchableOpacity>
              </React.Fragment>
            ))}
          </Card>
        </View>

        <Button
          title={t('logout')}
          variant="outline"
          onPress={() => {}}
          style={{ marginVertical: 16, marginBottom: 24 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
