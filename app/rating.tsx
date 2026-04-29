import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  I18nManager,
  Image,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../constants/Colors';
import ScreenHeader from '../components/ScreenHeader';
import StarRating from '../components/StarRating';
import Card from '../components/Card';
import Button from '../components/Button';
import { CLEANERS } from '../constants/mockData';

export default function RatingScreen() {
  const navigation = useNavigation();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [selectedQualities, setSelectedQualities] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const qualities = [
    { id: 'punctuality', label: 'الالتزام بالوقت', icon: '⏰' },
    { id: 'quality', label: 'جودة التنظيف', icon: '✨' },
    { id: 'professionalism', label: 'الاحترافية', icon: '📋' },
    { id: 'kindness', label: 'التعامل الراقي', icon: '❤️' },
  ];

  const cleaner = CLEANERS[0];
  const characterCount = feedback.length;
  const maxCharacters = 500;

  const toggleQuality = (id: string) => {
    setSelectedQualities((prev) =>
      prev.includes(id) ? prev.filter((q) => q !== id) : [...prev, id]
    );
  };

  const handleSubmitRating = async () => {
    if (rating === 0) {
      alert('يرجى اختيار تقييم');
      return;
    }

    setIsSubmitting(true);
    console.log('Submitting rating:', {
      rating,
      feedback,
      qualities: selectedQualities,
      cleanerId: cleaner.id,
    });

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('شكراً على التقييم!');
      navigation.goBack();
    }, 1500);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="تقييم الخدمة"
        subtitle="كيف كانت تجربتك اليوم؟"
        onBackPress={handleBackPress}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cleaner Info Card */}
        <Card style={styles.cleanerCard}>
          <View style={[styles.cleanerHeader, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Image source={{ uri: cleaner.avatar }} style={styles.cleanerAvatar} />
            <View
              style={[
                styles.cleanerInfo,
                {
                  marginRight: I18nManager.isRTL ? 0 : 12,
                  marginLeft: I18nManager.isRTL ? 12 : 0,
                  alignItems: I18nManager.isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <Text style={styles.cleanerName}>{cleaner.name}</Text>
              <Text style={styles.cleanerRole}>{cleaner.role}</Text>
            </View>
          </View>
        </Card>

        {/* Star Rating */}
        <View style={styles.ratingSection}>
          <Text style={[styles.ratingPrompt, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            قيم تجربتك مع {cleaner.name.split(' ')[0]}
          </Text>
          <StarRating
            rating={rating}
            onRatingChange={setRating}
            size={48}
            interactive
            showLabel={true}
          />
          {rating > 0 && (
            <Text style={styles.ratingDescr}>
              {rating === 1 && 'سيء'}
              {rating === 2 && 'متوسط'}
              {rating === 3 && 'جيد'}
              {rating === 4 && 'ممتاز'}
              {rating === 5 && 'رائع جداً'}
            </Text>
          )}
        </View>

        {/* Feedback Text */}
        <View style={styles.feedbackSection}>
          <Text style={[styles.feedbackLabel, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            شاركنا رأيك
          </Text>
          <Text style={[styles.feedbackHelper, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            اكتب ملاحظاتك عن الخدمة، رأيك يساعدنا على التحسين
          </Text>
          <View style={styles.textInputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="اكتب تقييمك هنا..."
              placeholderTextColor={Colors.text.gray}
              value={feedback}
              onChangeText={setFeedback}
              multiline
              maxLength={maxCharacters}
              textAlignVertical="top"
            />
            <Text style={styles.characterCount}>
              {characterCount}/{maxCharacters}
            </Text>
          </View>
        </View>

        {/* Quality Tags */}
        <View style={styles.qualitiesSection}>
          <Text style={[styles.qualitiesLabel, { textAlign: I18nManager.isRTL ? 'right' : 'left' }]}>
            ما الذي أعجبك في الخدمة؟
          </Text>
          <View
            style={[
              styles.qualitiesGrid,
              { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            {qualities.map((quality) => (
              <TouchableOpacity
                key={quality.id}
                style={[
                  styles.qualityTag,
                  selectedQualities.includes(quality.id) && styles.qualityTagSelected,
                ]}
                onPress={() => toggleQuality(quality.id)}
              >
                <Text style={styles.qualityIcon}>{quality.icon}</Text>
                <Text
                  style={[
                    styles.qualityText,
                    selectedQualities.includes(quality.id) && styles.qualityTextSelected,
                  ]}
                >
                  {quality.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Important Notice */}
        <Card style={styles.noticeCard} background={Colors.background.lightTeal}>
          <View style={[styles.noticeContent, { flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row' }]}>
            <Text style={styles.noticeIcon}>✓</Text>
            <Text style={styles.noticeText}>
              نحرص على تقديم أفضل الخدمات بناءً على ملاحظاتك
            </Text>
          </View>
        </Card>

        {/* Submit Button */}
        <Button
          title="إرسال التقييم"
          variant="primary"
          onPress={handleSubmitRating}
          loading={isSubmitting}
          style={styles.submitButton}
        />

        {/* Skip Option */}
        <TouchableOpacity
          onPress={handleBackPress}
          style={styles.skipButton}
        >
          <Text style={styles.skipText}>تخطي التقييم</Text>
        </TouchableOpacity>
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
    paddingTop: 16,
  },
  cleanerCard: {
    marginBottom: 24,
  },
  cleanerHeader: {
    alignItems: 'center',
  },
  cleanerAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.background.light,
  },
  cleanerInfo: {
    flex: 1,
  },
  cleanerName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 2,
  },
  cleanerRole: {
    fontSize: 13,
    color: Colors.text.gray,
    fontFamily: 'Arial',
  },
  ratingSection: {
    alignItems: 'center',
    marginBottom: 28,
    paddingVertical: 20,
    backgroundColor: Colors.background.light,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  ratingPrompt: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 16,
  },
  ratingDescr: {
    fontSize: 13,
    color: Colors.primary.green,
    fontFamily: 'Arial',
    marginTop: 12,
    fontWeight: '600',
  },
  feedbackSection: {
    marginBottom: 24,
  },
  feedbackLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 4,
  },
  feedbackHelper: {
    fontSize: 12,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginBottom: 10,
    lineHeight: 16,
  },
  textInputContainer: {
    position: 'relative',
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border.light,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    minHeight: 100,
    backgroundColor: Colors.background.light,
    fontSize: 13,
    color: Colors.text.dark,
    fontFamily: 'Arial',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  characterCount: {
    fontSize: 11,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    marginTop: 6,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  qualitiesSection: {
    marginBottom: 24,
  },
  qualitiesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.dark,
    fontFamily: 'Arial',
    marginBottom: 12,
  },
  qualitiesGrid: {
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  qualityTag: {
    flex: 1,
    minWidth: '48%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: Colors.border.light,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: Colors.background.white,
  },
  qualityTagSelected: {
    borderColor: Colors.primary.blue,
    backgroundColor: Colors.background.lightBlue,
  },
  qualityIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  qualityText: {
    fontSize: 11,
    color: Colors.text.gray,
    fontFamily: 'Arial',
    fontWeight: '500',
    textAlign: 'center',
  },
  qualityTextSelected: {
    color: Colors.primary.blue,
    fontWeight: '600',
  },
  noticeCard: {
    marginBottom: 24,
    padding: 12,
  },
  noticeContent: {
    alignItems: 'center',
    gap: 10,
  },
  noticeIcon: {
    fontSize: 20,
    color: Colors.primary.green,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: Colors.primary.teal,
    fontFamily: 'Arial',
    fontWeight: '500',
    lineHeight: 16,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  submitButton: {
    marginBottom: 12,
  },
  skipButton: {
    paddingVertical: 12,
    marginBottom: 24,
    alignItems: 'center',
  },
  skipText: {
    fontSize: 13,
    color: Colors.primary.green,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
});
