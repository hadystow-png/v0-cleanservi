import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function OffersScreen() {
  const { colors, t, flexDir, textAlign, language } = useApp();
  const [promo, setPromo] = useState('');

  const offers = [
    {
      id: 'off-1',
      title: t('discount20'),
      desc: t('discount20Desc'),
      icon: '⭐',
      bg: colors.background.lightTeal,
      accent: colors.primary.green,
      tag: t('weeklyOffer'),
      code: 'CLEAN20',
    },
    {
      id: 'off-2',
      title: t('summerOffer'),
      desc: t('summerOfferDesc'),
      icon: '☀️',
      bg: '#FEF3C7',
      accent: colors.secondary.orange,
      tag: t('seasonalOffers'),
      code: 'SUMMER25',
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.light }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.dark, textAlign }}>
            {t('offersAndDiscounts')}
          </Text>
          <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 4, textAlign }}>
            {t('specialOffers')}
          </Text>
        </View>

        {/* Promo Code */}
        <Card style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text.dark, textAlign, marginBottom: 8 }}>
            🎟️ {t('promoCode')}
          </Text>
          <View style={{ flexDirection: flexDir, gap: 8 }}>
            <TextInput
              value={promo}
              onChangeText={setPromo}
              placeholder={t('enterPromo')}
              placeholderTextColor={colors.text.gray}
              style={{
                flex: 1,
                paddingVertical: 12,
                paddingHorizontal: 12,
                backgroundColor: colors.background.light,
                borderRadius: 10,
                fontSize: 13,
                color: colors.text.dark,
                textAlign,
              }}
            />
            <Button title={t('apply')} onPress={() => {}} size="md" />
          </View>
        </Card>

        {/* Offer cards */}
        {offers.map((o) => (
          <Card
            key={o.id}
            style={{
              marginBottom: 12,
              backgroundColor: o.bg,
              borderLeftWidth: 4,
              borderLeftColor: o.accent,
            }}
          >
            <View style={{ flexDirection: flexDir, gap: 12 }}>
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: '#fff',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 28 }}>{o.icon}</Text>
              </View>
              <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
                <Text style={{ fontSize: 10, fontWeight: '700', color: o.accent, marginBottom: 4 }}>
                  {o.tag.toUpperCase()}
                </Text>
                <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark, marginBottom: 4 }}>
                  {o.title}
                </Text>
                <Text style={{ fontSize: 11, color: colors.text.gray, lineHeight: 16, textAlign }}>
                  {o.desc}
                </Text>
                <View
                  style={{
                    marginTop: 10,
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    backgroundColor: '#fff',
                    borderRadius: 6,
                    borderWidth: 1,
                    borderColor: o.accent,
                    borderStyle: 'dashed' as any,
                  }}
                >
                  <Text style={{ fontSize: 11, fontWeight: '700', color: o.accent, letterSpacing: 1 }}>
                    {o.code}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        ))}

        {/* Invite friends */}
        <Card
          style={{
            marginBottom: 16,
            backgroundColor: colors.background.lightBlue,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary.blue,
          }}
        >
          <View style={{ flexDirection: flexDir, gap: 12, marginBottom: 12 }}>
            <Text style={{ fontSize: 32 }}>🎁</Text>
            <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark, marginBottom: 4 }}>
                {t('inviteFriends')}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.gray, lineHeight: 16, textAlign }}>
                {t('inviteFriendsDesc')}
              </Text>
            </View>
          </View>
          <Button title={t('inviteFriendsButton')} onPress={() => {}} />
        </Card>

        {/* Rewards */}
        <Card style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: flexDir, justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
              <Text style={{ fontSize: 13, color: colors.text.gray }}>🏆 {t('rewards')}</Text>
              <Text style={{ fontSize: 22, fontWeight: '800', color: colors.primary.green, marginTop: 4 }}>
                1,250 <Text style={{ fontSize: 12, color: colors.text.gray }}>{t('points')}</Text>
              </Text>
            </View>
            <View
              style={{
                paddingHorizontal: 12,
                paddingVertical: 8,
                backgroundColor: colors.primary.green,
                borderRadius: 10,
              }}
            >
              <Text style={{ fontSize: 11, color: '#fff', fontWeight: '700' }}>
                {language === 'ar' ? 'استبدل الآن' : 'Redeem'}
              </Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
