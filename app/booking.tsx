import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  I18nManager,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../constants/Colors';
import ScreenHeader from '../components/ScreenHeader';
import Button from '../components/Button';
import Card from '../components/Card';
import CleanerCard from '../components/CleanerCard';
import { SAVED_ADDRESSES, CLEANERS } from '../constants/mockData';

export default function BookingScreen() {
  const navigation = useNavigation();
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState('addr1');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedCleaner, setSelectedCleaner] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const timeSlots = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

  const handleBackPress = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleNextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleConfirmBooking = () => {
    console.log('Booking confirmed:', {
      address: selectedAddress,
      date: selectedDate,
      time: selectedTime,
      cleaner: selectedCleaner,
    });
    navigation.navigate('tracking');
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return <StepOne selectedAddress={selectedAddress} onSelectAddress={setSelectedAddress} />;
      case 2:
        return (
          <StepTwo
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onDateChange={setSelectedDate}
            onTimeChange={setSelectedTime}
            timeSlots={timeSlots}
            showDatePicker={showDatePicker}
            setShowDatePicker={setShowDatePicker}
            showTimePicker={showTimePicker}
            setShowTimePicker={setShowTimePicker}
          />
        );
      case 3:
        return (
          <StepThree selectedCleaner={selectedCleaner} onSelectCleaner={setSelectedCleaner} />
        );
      case 4:
        return <StepFour />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="حجز خدمة التنظيف"
        subtitle={`الخطوة ${step} من 4`}
        onBackPress={handleBackPress}
        step={step}
        totalSteps={4}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderStepContent()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 1 && (
          <Button
            title="السابق"
            variant="outline"
            onPress={() => setStep(step - 1)}
            style={styles.buttonHalf}
          />
        )}
        <Button
          title={step === 4 ? 'تأكيد الحجز' : 'التالي'}
          variant="primary"
          onPress={step === 4 ? handleConfirmBooking : handleNextStep}
          style={step > 1 ? styles.buttonHalf : undefined}
        />
      </View>
    </SafeAreaView>
  );
}

function StepOne({
  selectedAddress,
  onSelectAddress,
}: {
  selectedAddress: string;
  onSelectAddress: (id: string) => void;
}) {
  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>اختر عنوان الخدمة</Text>
      <View style={styles.addressList}>
        {SAVED_ADDRESSES.map((addr) => (
          <TouchableOpacity
            key={addr.id}
            onPress={() => onSelectAddress(addr.id)}
            style={[
              styles.addressItem,
              selectedAddress === addr.id && styles.selectedAddress,
            ]}
          >
            <View style={[styles.radioOuter, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
              <View
                style={[
                  styles.radioInner,
                  selectedAddress === addr.id && styles.radioSelected,
                ]}
              />
              <View style={[styles.addressInfo, { marginRight: I18nManager.isRTL ? 0 : 12, marginLeft: I18nManager.isRTL ? 12 : 0 }]}>
                <Text style={styles.addressType}>{addr.type}</Text>
                <Text style={styles.addressText}>{addr.address}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function StepTwo({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  timeSlots,
  showDatePicker,
  setShowDatePicker,
  showTimePicker,
  setShowTimePicker,
}: any) {
  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>اختر التاريخ والوقت</Text>

      <Text style={styles.subheading}>التاريخ</Text>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateButtonText}>
          {selectedDate || 'اختر التاريخ'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>الوقت</Text>
      <View style={styles.timeGrid}>
        {timeSlots.map((time: string) => (
          <TouchableOpacity
            key={time}
            style={[
              styles.timeSlot,
              selectedTime === time && styles.selectedTimeSlot,
            ]}
            onPress={() => onTimeChange(time)}
          >
            <Text
              style={[
                styles.timeText,
                selectedTime === time && styles.selectedTimeText,
              ]}
            >
              {time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function StepThree({
  selectedCleaner,
  onSelectCleaner,
}: {
  selectedCleaner: string;
  onSelectCleaner: (id: string) => void;
}) {
  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>اختر عامل التنظيف</Text>
      {CLEANERS.map((cleaner) => (
        <TouchableOpacity
          key={cleaner.id}
          onPress={() => onSelectCleaner(cleaner.id)}
          activeOpacity={0.7}
        >
          <CleanerCard
            {...cleaner}
            selected={selectedCleaner === cleaner.id}
            showAvailable
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

function StepFour() {
  const address = SAVED_ADDRESSES[0];

  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>تأكيد الحجز</Text>

      <Card style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>الخدمة:</Text>
          <Text style={styles.summaryValue}>تنظيف منازل</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>الموقع:</Text>
          <Text style={styles.summaryValue}>{address.type}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>التاريخ والوقت:</Text>
          <Text style={styles.summaryValue}>غداً، 02:00 م</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>العامل:</Text>
          <Text style={styles.summaryValue}>فاطمة أحمد</Text>
        </View>
      </Card>

      <Card style={styles.priceCard}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>السعر:</Text>
          <Text style={styles.price}>150 ر.س</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>الضريبة (15%):</Text>
          <Text style={styles.price}>22.5 ر.س</Text>
        </View>
        <View style={[styles.divider, { marginVertical: 12 }]} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>الإجمالي:</Text>
          <Text style={styles.totalPrice}>172.5 ر.س</Text>
        </View>
      </Card>
    </View>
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
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
    gap: 8,
  },
  buttonHalf: {
    flex: 1,
  },
  stepContainer: {
    paddingVertical: 16,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 16,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  subheading: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginTop: 16,
    marginBottom: 8,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  addressList: {
    gap: 12,
  },
  addressItem: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: Colors.border.light,
    borderRadius: 12,
    backgroundColor: Colors.background.white,
  },
  selectedAddress: {
    borderColor: Colors.primary.blue,
    backgroundColor: Colors.background.lightBlue,
  },
  radioOuter: {
    alignItems: 'center',
    gap: 12,
  },
  radioInner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border.medium,
    backgroundColor: 'white',
  },
  radioSelected: {
    borderColor: Colors.primary.blue,
    backgroundColor: Colors.primary.blue,
  },
  addressInfo: {
    flex: 1,
  },
  addressType: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    lineHeight: 16,
  },
  dateButton: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border.light,
    borderRadius: 8,
    backgroundColor: Colors.background.light,
    marginBottom: 16,
  },
  dateButtonText: {
    fontSize: 14,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  timeSlot: {
    flex: 1,
    minWidth: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: Colors.border.light,
    borderRadius: 8,
    backgroundColor: Colors.background.light,
    alignItems: 'center',
  },
  selectedTimeSlot: {
    borderColor: Colors.primary.blue,
    backgroundColor: Colors.primary.blue,
  },
  timeText: {
    fontSize: 13,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '500',
  },
  selectedTimeText: {
    color: 'white',
  },
  summaryCard: {
    marginVertical: 16,
  },
  summaryRow: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  summaryLabel: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 13,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
  priceCard: {
    marginVertical: 16,
  },
  priceRow: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  priceLabel: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  price: {
    fontSize: 13,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  totalLabel: {
    fontSize: 15,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    fontWeight: '700',
  },
  totalPrice: {
    fontSize: 16,
    color: Colors.primary.blue,
    fontFamily: 'Arial',
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border.light,
    marginVertical: 8,
  },
});
