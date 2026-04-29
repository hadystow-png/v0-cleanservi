import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import ScreenHeader from '../components/ScreenHeader';
import StarRating from '../components/StarRating';
import Card from '../components/Card';
import Button from '../components/Button';
import { CLEANERS } from '../constants/mockData';

export default function RatingScreen() {
  const router = useRouter();
  const { colors, t, flexDir, textAlign } = useApp();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const cleaner = CLEANERS[0];
  const max = 500;

  const qualities = [
    { id: 'punctuality', label: t('punctuality'), icon: '⏰' },
    { id: 'quality', label: t('cleanliness'), icon: '✨' },
    { id: 'professionalism', label: t('professionalism'), icon: '📋' },
    { id: 'kindness', label: t('kindness'), icon: '❤️' },
  ];

  const ratingLabel = (r: number) => {
    if (r === 1) return t('poor');
    if (r === 2) return t('average');
    if (r === 3) return t('good');
    if (r === 4) return t('excellent');
    if (r === 5) return t('amazing');
    return '';
  };

  const toggle = (id: string) =>
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const submit = () => {
    if (rating === 0) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      router.replace('/(tabs)/home');
    }, 800);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
      <ScreenHeader
        title={t('rateService')}
        subtitle={t('howWasExperience')}
        onBackPress={() => router.back()}
      />

      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 12 }} showsVerticalScrollIndicator={false}>
        <Card style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: flexDir, alignItems: 'center' }}>
            <Image
              source={{ uri: cleaner.avatar }}
              style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.background.light }}
            />
            <View
              style={{
                flex: 1,
                marginHorizontal: 12,
                alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.dark }}>
                {cleaner.name}
              </Text>
              <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 2 }}>
                {cleaner.role}
              </Text>
            </View>
          </View>
        </Card>

        {/* Stars */}
        <View
          style={{
            alignItems: 'center',
            paddingVertical: 20,
            backgroundColor: colors.background.light,
            borderRadius: 16,
            marginBottom: 20,
            paddingHorizontal: 16,
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.dark, marginBottom: 16, textAlign: 'center' }}>
            {t('rateExperience')} {cleaner.name.split(' ')[0]}
          </Text>
          <StarRating rating={rating} onRatingChange={setRating} size={44} interactive />
          {rating > 0 && (
            <Text style={{ fontSize: 14, color: colors.primary.green, marginTop: 8, fontWeight: '700' }}>
              {ratingLabel(rating)}
            </Text>
          )}
        </View>

        {/* Quality tags */}
        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.dark, marginBottom: 12, textAlign }}>
          {t('whatYouLiked')}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
          {qualities.map((q) => {
            const isSel = selected.includes(q.id);
            return (
              <TouchableOpacity
                key={q.id}
                onPress={() => toggle(q.id)}
                style={{
                  width: '48%',
                  paddingVertical: 14,
                  paddingHorizontal: 8,
                  borderWidth: 2,
                  borderColor: isSel ? colors.primary.green : colors.border.light,
                  borderRadius: 10,
                  alignItems: 'center',
                  backgroundColor: isSel ? colors.background.lightTeal : colors.background.white,
                }}
              >
                <Text style={{ fontSize: 22, marginBottom: 6 }}>{q.icon}</Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: isSel ? colors.primary.darkGreen : colors.text.dark,
                    fontWeight: isSel ? '700' : '500',
                    textAlign: 'center',
                  }}
                >
                  {q.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Feedback */}
        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.dark, marginBottom: 4, textAlign }}>
          {t('shareOpinion')}
        </Text>
        <Text style={{ fontSize: 11, color: colors.text.gray, marginBottom: 10, textAlign }}>
          {t('feedbackPlaceholder')}
        </Text>
        <TextInput
          value={feedback}
          onChangeText={setFeedback}
          multiline
          maxLength={max}
          textAlignVertical="top"
          placeholderTextColor={colors.text.gray}
          style={{
            borderWidth: 1,
            borderColor: colors.border.light,
            borderRadius: 10,
            padding: 12,
            minHeight: 100,
            backgroundColor: colors.background.light,
            fontSize: 13,
            color: colors.text.dark,
            textAlign,
          }}
        />
        <Text style={{ fontSize: 10, color: colors.text.gray, marginTop: 6, textAlign }}>
          {feedback.length}/{max}
        </Text>

        <Card style={{ marginTop: 20, marginBottom: 16, backgroundColor: colors.background.lightTeal }}>
          <View style={{ flexDirection: flexDir, alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 22 }}>✓</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, color: colors.primary.darkGreen, fontWeight: '700', textAlign }}>
                {t('yourRatingMatters')}
              </Text>
              <Text style={{ fontSize: 10, color: colors.text.gray, marginTop: 2, textAlign }}>
                {t('yourRatingMattersDesc')}
              </Text>
            </View>
          </View>
        </Card>

        <Button
          title={t('submitRating')}
          onPress={submit}
          loading={submitting}
          disabled={rating === 0}
          style={{ marginBottom: 12 }}
        />
        <TouchableOpacity onPress={() => router.back()} style={{ paddingVertical: 12, marginBottom: 24, alignItems: 'center' }}>
          <Text style={{ fontSize: 13, color: colors.text.gray, fontWeight: '600' }}>
            {t('skip')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
