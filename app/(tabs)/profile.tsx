import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  I18nManager,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../constants/Colors';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { USER_PROFILE, SAVED_ADDRESSES, PAYMENT_METHODS } from '../../constants/mockData';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [expandedAddresses, setExpandedAddresses] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            الملف الشخصي
          </Text>
        </View>

        {/* User Info Card */}
        <Card style={styles.userCard}>
          <View
            style={[
              styles.userHeader,
              { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <Image source={{ uri: USER_PROFILE.avatar }} style={styles.avatar} />
            <View
              style={[
                styles.userInfo,
                {
                  marginRight: I18nManager.isRTL ? 0 : 12,
                  marginLeft: I18nManager.isRTL ? 12 : 0,
                  alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <View style={[styles.nameRow, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
                <Text style={styles.userName}>{USER_PROFILE.name}</Text>
                {USER_PROFILE.verified && <Text style={styles.verified}>✓</Text>}
              </View>
              <Text style={styles.userPhone}>{USER_PROFILE.phone}</Text>
              <Text style={styles.userEmail}>{USER_PROFILE.email}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editIcon}>✏️</Text>
            <Text style={styles.editText}>تعديل الملف الشخصي</Text>
          </TouchableOpacity>
        </Card>

        {/* Membership Section */}
        <Card style={styles.membershipCard}>
          <View
            style={[
              styles.membershipContent,
              { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <View style={styles.membershipIcon}>
              <Text style={styles.starIcon}>⭐</Text>
            </View>
            <View
              style={[
                styles.membershipInfo,
                {
                  marginRight: I18nManager.isRTL ? 0 : 12,
                  marginLeft: I18nManager.isRTL ? 12 : 0,
                  alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <Text style={styles.membershipTitle}>عضوية مميزة</Text>
              <Text style={styles.membershipDesc}>احصل على خصومات وعروض حصرية</Text>
            </View>
          </View>
        </Card>

        {/* Saved Addresses Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Text style={styles.sectionTitle}>العناوين المحفوظة</Text>
            <TouchableOpacity
              onPress={() => setExpandedAddresses(!expandedAddresses)}
            >
              <Text style={styles.sectionToggle}>{expandedAddresses ? '▼' : '▶'}</Text>
            </TouchableOpacity>
          </View>

          {expandedAddresses && (
            <View style={styles.addressesList}>
              {SAVED_ADDRESSES.map((addr) => (
                <Card key={addr.id} style={styles.addressCard} padding={12}>
                  <View
                    style={[
                      styles.addressContent,
                      { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <Text style={styles.addressIcon}>📍</Text>
                    <View
                      style={[
                        styles.addressDetails,
                        {
                          marginRight: I18nManager.isRTL ? 0 : 8,
                          marginLeft: I18nManager.isRTL ? 8 : 0,
                          alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start',
                        },
                      ]}
                    >
                      <Text style={styles.addressType}>{addr.type}</Text>
                      <Text style={styles.addressText}>{addr.address}</Text>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          )}
        </View>

        {/* Payment Methods Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { textAlign: I18nManager.isRTL ? 'right' : 'left', marginBottom: 12 }]}>
            طرق الدفع
          </Text>
          <Card style={styles.paymentCard}>
            {PAYMENT_METHODS.slice(0, 2).map((method) => (
              <View key={method.id}>
                <View
                  style={[
                    styles.paymentItem,
                    { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  <View style={styles.paymentRadio} />
                  <Text style={styles.paymentName}>{method.name}</Text>
                </View>
              </View>
            ))}
          </Card>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { textAlign: I18nManager.isRTL ? 'right' : 'left', marginBottom: 12 }]}>
            الإعدادات
          </Text>
          <Card style={styles.settingsList}>
            <View
              style={[
                styles.settingItem,
                { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <View style={styles.settingIcon}>
                <Text>🔔</Text>
              </View>
              <View style={styles.settingLabel}>
                <Text style={styles.settingTitle}>الإشعارات</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: Colors.border.light, true: Colors.primary.green }}
              />
            </View>
            <View style={styles.divider} />
            <TouchableOpacity
              style={[
                styles.settingItem,
                { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <View style={styles.settingIcon}>
                <Text>🎧</Text>
              </View>
              <View style={styles.settingLabel}>
                <Text style={styles.settingTitle}>المساعدة والدعم</Text>
              </View>
              <Text style={styles.arrow}>{I18nManager.isRTL ? '←' : '→'}</Text>
            </TouchableOpacity>
          </Card>
        </View>

        {/* Logout Button */}
        <Button
          title="تسجيل الخروج"
          variant="outline"
          onPress={() => console.log('Logout')}
          style={styles.logoutButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    marginTop: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  userCard: {
    marginBottom: 16,
  },
  userHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.background.light,
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  verified: {
    color: Colors.primary.green,
    fontSize: 16,
  },
  userPhone: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  editButton: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    gap: 6,
  },
  editIcon: {
    fontSize: 16,
  },
  editText: {
    fontSize: 13,
    color: Colors.primary.green,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
  membershipCard: {
    marginBottom: 20,
    backgroundColor: Colors.background.lightTeal,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary.green,
  },
  membershipContent: {
    alignItems: 'center',
  },
  membershipIcon: {
    fontSize: 28,
  },
  membershipInfo: {
    flex: 1,
  },
  membershipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 2,
  },
  membershipDesc: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  sectionToggle: {
    fontSize: 12,
    color: Colors.primary.green,
    fontWeight: '600',
  },
  addressesList: {
    gap: 8,
  },
  addressCard: {
    padding: 12,
  },
  addressContent: {
    alignItems: 'center',
  },
  addressIcon: {
    fontSize: 20,
  },
  addressDetails: {
    flex: 1,
  },
  addressType: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 2,
  },
  addressText: {
    fontSize: 11,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  paymentCard: {
    padding: 0,
  },
  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  paymentRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border.light,
  },
  paymentName: {
    fontSize: 13,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '500',
  },
  settingsList: {
    padding: 0,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 4,
  },
  settingLabel: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 13,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '500',
  },
  arrow: {
    fontSize: 14,
    color: Colors.text.gray,
  },
  logoutButton: {
    marginVertical: 16,
    marginBottom: 24,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border.light,
  },
  starIcon: {
    fontSize: 28,
  },
});
