import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  I18nManager,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../constants/Colors';
import Card from '../../components/Card';
import ServiceCard from '../../components/ServiceCard';
import CleanerCard from '../../components/CleanerCard';
import { SERVICES, CLEANERS, USER_PROFILE } from '../../constants/mockData';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [selectedCleaner, setSelectedCleaner] = useState<string | null>(null);

  const handleServicePress = (serviceId: string) => {
    console.log('Selected service:', serviceId);
  };

  const handleCleanerPress = (cleanerId: string) => {
    setSelectedCleaner(cleanerId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.content}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.headerContent, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Image
              source={{ uri: USER_PROFILE.avatar }}
              style={styles.avatar}
            />
            <View style={[styles.greetingContainer, { alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start' }]}>
              <Text style={styles.greeting}>مرحباً، {USER_PROFILE.name.split(' ')[0]} 👋</Text>
              <Text style={styles.subtext}>كيف يمكننا مساعدتك اليوم؟</Text>
            </View>
          </View>
        </View>

        {/* Map Placeholder */}
        <Card style={styles.mapCard} shadow padding={0}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapText}>🗺️ الخريطة</Text>
            <Text style={styles.mapSubtext}>عرض العمال بالقرب منك</Text>
          </View>
        </Card>

        {/* Services Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Text style={styles.sectionTitle}>خدماتنا</Text>
            <TouchableOpacity style={styles.viewAllLink}>
              <Text style={styles.viewAllText}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.servicesGrid}>
            {SERVICES.slice(0, 2).map((service) => (
              <ServiceCard
                key={service.id}
                {...service}
                onPress={() => handleServicePress(service.id)}
              />
            ))}
          </View>
        </View>

        {/* Cleaners Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Text style={styles.sectionTitle}>عمال نظافة بالقرب منك</Text>
            <TouchableOpacity style={styles.viewAllLink}>
              <Text style={styles.viewAllText}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          {CLEANERS.map((cleaner) => (
            <CleanerCard
              key={cleaner.id}
              {...cleaner}
              selected={selectedCleaner === cleaner.id}
              onPress={() => handleCleanerPress(cleaner.id)}
              showAvailable
            />
          ))}
        </View>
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
  headerContent: {
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    marginLeft: 12,
    backgroundColor: Colors.background.light,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 2,
  },
  subtext: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  mapCard: {
    marginBottom: 20,
    backgroundColor: Colors.background.lightBlue,
  },
  mapPlaceholder: {
    paddingVertical: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontSize: 24,
    marginBottom: 8,
  },
  mapSubtext: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
  },
  viewAllLink: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  viewAllText: {
    fontSize: 13,
    color: Colors.primary.green,
    fontWeight: '500',
    fontFamily: 'Arial',
  },
  servicesGrid: {
    marginBottom: 8,
  },
});
