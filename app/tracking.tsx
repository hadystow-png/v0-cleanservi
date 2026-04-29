import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  I18nManager,
  Image,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../constants/Colors';
import Card from '../components/Card';
import Button from '../components/Button';

export default function TrackingScreen() {
  const navigation = useNavigation();
  const [eta, setEta] = useState(12);
  const [distance, setDistance] = useState(2.4);
  const [cleanerPosition, setCleanerPosition] = useState(0);
  const animatedPosition = new Animated.Value(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setEta((prev) => (prev > 0 ? prev - 1 : 0));
      setDistance((prev) => (prev > 0 ? prev - 0.1 : 0));
      setCleanerPosition((prev) => (prev < 100 ? prev + 2 : 100));

      Animated.timing(animatedPosition, {
        toValue: cleanerPosition < 100 ? cleanerPosition + 2 : 100,
        duration: 1000,
        useNativeDriver: false,
      }).start();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleCancel = () => {
    console.log('Booking cancelled');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>{I18nManager.isRTL ? '→' : '←'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>جاري الوصول إليك</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Text style={styles.helpIcon}>🎧</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <Card style={styles.mapCard} padding={0} shadow>
          <View style={styles.map}>
            <Text style={styles.mapText}>🗺️ Live Map</Text>
            {/* Simulated route line */}
            <View
              style={[
                styles.routeLine,
                {
                  width: `${cleanerPosition}%`,
                },
              ]}
            />
            {/* Cleaner position */}
            <View
              style={[
                styles.cleanerMarker,
                {
                  left: `${cleanerPosition}%`,
                  top: '30%',
                },
              ]}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
                }}
                style={styles.cleanerAvatar}
              />
            </View>
            {/* Destination marker */}
            <View style={[styles.destinationMarker, { bottom: '20%', left: '20%' }]}>
              <Text style={styles.markerIcon}>🏠</Text>
            </View>
          </View>
        </Card>

        {/* ETA and Distance Info */}
        <View style={styles.infoSection}>
          <Card style={styles.infoCard}>
            <View style={[styles.infoRow, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.infoBox}>
                <Text style={styles.infoValue}>{eta}</Text>
                <Text style={styles.infoLabel}>دقيقة</Text>
                <Text style={styles.infoSubtext}>وقت الوصول المتوقع</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoBox}>
                <Text style={styles.infoValue}>{distance.toFixed(1)}</Text>
                <Text style={styles.infoLabel}>كم</Text>
                <Text style={styles.infoSubtext}>المسافة المتبقية</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Cleaner Profile Card */}
        <Card style={styles.cleanerCard}>
          <View style={[styles.cleanerHeader, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
              }}
              style={styles.profileAvatar}
            />
            <View style={[styles.cleanerInfo, { marginRight: I18nManager.isRTL ? 0 : 12, marginLeft: I18nManager.isRTL ? 12 : 0, alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start' }]}>
              <Text style={styles.cleanerName}>أحمد علي</Text>
              <Text style={styles.cleanerRole}>عامل نظافة متخصص</Text>
              <View style={[styles.ratingContainer, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
                <Text style={styles.rating}>⭐ 4.9</Text>
                <Text style={styles.platform}>تويوتا هايلاكس</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Action Buttons */}
          <View
            style={[
              styles.actionButtons,
              { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionLabel}>درردشة</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📞</Text>
              <Text style={styles.actionLabel}>اتصال</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📤</Text>
              <Text style={styles.actionLabel}>مشاركة الموقع</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Service Details */}
        <Card style={styles.detailsCard}>
          <Text style={[styles.detailsTitle, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            خدمة تنظيف عميق
          </Text>
          <View style={styles.timeRange}>
            <Text style={styles.timeText}>10:00 - 12:00</Text>
            <Text style={styles.dateText}>اليوم</Text>
          </View>
        </Card>

        {/* Cancel Button */}
        <Button
          title="إلغاء الطلب"
          variant="outline"
          onPress={handleCancel}
          style={styles.cancelButton}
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
  header: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: 24,
    color: Colors.text.dark,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    flex: 1,
    textAlign: 'center',
  },
  helpButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpIcon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  mapCard: {
    marginVertical: 16,
    height: 300,
    paddingHorizontal: 0,
    paddingVertical: 0,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
    backgroundColor: Colors.background.light,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapText: {
    fontSize: 20,
    fontWeight: '600',
  },
  routeLine: {
    position: 'absolute',
    height: 4,
    backgroundColor: Colors.primary.blue,
    bottom: '35%',
    left: 0,
    borderRadius: 2,
  },
  cleanerMarker: {
    position: 'absolute',
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cleanerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: Colors.primary.green,
  },
  destinationMarker: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  markerIcon: {
    fontSize: 24,
  },
  infoSection: {
    marginVertical: 12,
  },
  infoCard: {
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  infoRow: {
    height: 80,
  },
  infoBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  infoValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary.green,
    fontFamily: 'Arial',
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginTop: 2,
  },
  infoSubtext: {
    fontSize: 10,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginTop: 2,
  },
  cleanerCard: {
    marginVertical: 12,
  },
  cleanerHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.background.light,
  },
  cleanerInfo: {
    flex: 1,
  },
  cleanerName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  cleanerRole: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginTop: 2,
  },
  ratingContainer: {
    marginTop: 6,
    gap: 8,
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
  platform: {
    fontSize: 11,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  actionButtons: {
    marginTop: 12,
    gap: 12,
    paddingTop: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background.light,
    borderRadius: 8,
  },
  actionIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionLabel: {
    fontSize: 11,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    fontWeight: '500',
  },
  detailsCard: {
    marginVertical: 12,
  },
  detailsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 12,
  },
  timeRange: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  dateText: {
    fontSize: 13,
    color: Colors.primary.green,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
  cancelButton: {
    marginVertical: 16,
    marginBottom: 24,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border.light,
    marginVertical: 8,
  },
});
