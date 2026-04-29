import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import Card from '../../components/Card';
import { CLEANERS } from '../../constants/mockData';

interface Conv {
  id: string;
  cleanerId: string;
  lastMessageAr: string;
  lastMessageEn: string;
  time: string;
  unread: number;
  online: boolean;
}

const CONVERSATIONS: Conv[] = [
  {
    id: 'conv-1',
    cleanerId: 'c1',
    lastMessageAr: 'حسناً، سأكون عندك في الموعد بإذن الله',
    lastMessageEn: 'Sure, I will be there on time, God willing',
    time: '10:24',
    unread: 2,
    online: true,
  },
  {
    id: 'conv-2',
    cleanerId: 'c2',
    lastMessageAr: 'شكراً جزيلاً، نقدّر تعاونكم',
    lastMessageEn: 'Thank you so much, we appreciate it',
    time: 'أمس',
    unread: 0,
    online: false,
  },
  {
    id: 'conv-3',
    cleanerId: 'c3',
    lastMessageAr: 'هل تحتاج تنظيف عميق هذه المرة؟',
    lastMessageEn: 'Do you need a deep clean this time?',
    time: '2026-04-26',
    unread: 0,
    online: false,
  },
];

interface Msg { id: string; fromMe: boolean; text: string; time: string; }

const SAMPLE_THREAD: Msg[] = [
  { id: 'm1', fromMe: false, text: 'مرحباً، أنا في الطريق إليك', time: '10:18' },
  { id: 'm2', fromMe: true, text: 'تمام، شكراً', time: '10:20' },
  { id: 'm3', fromMe: false, text: 'سأصل خلال 10 دقائق تقريباً', time: '10:23' },
];

export default function MessagesScreen() {
  const { colors, t, flexDir, textAlign, language, isRTL } = useApp();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [thread, setThread] = useState(SAMPLE_THREAD);

  const active = CONVERSATIONS.find((c) => c.id === activeId);
  const activeCleaner = active ? CLEANERS.find((c) => c.id === active.cleanerId) : null;

  if (active && activeCleaner) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.white }}>
        {/* Header */}
        <View
          style={{
            flexDirection: flexDir,
            alignItems: 'center',
            paddingHorizontal: 12,
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: colors.border.light,
            gap: 10,
          }}
        >
          <TouchableOpacity onPress={() => setActiveId(null)} style={{ padding: 6 }}>
            <Text style={{ fontSize: 22, color: colors.text.dark }}>{isRTL ? '→' : '←'}</Text>
          </TouchableOpacity>
          <Image
            source={{ uri: activeCleaner.avatar }}
            style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.background.light }}
          />
          <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark }}>
              {activeCleaner.name}
            </Text>
            <Text style={{ fontSize: 11, color: active.online ? colors.status.success : colors.text.gray }}>
              {active.online ? '● ' + t('online') : t('offline')}
            </Text>
          </View>
          <TouchableOpacity style={{ padding: 8 }}>
            <Text style={{ fontSize: 18 }}>📞</Text>
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView style={{ flex: 1, padding: 12 }}>
            {thread.map((m) => (
              <View
                key={m.id}
                style={{
                  alignSelf: m.fromMe ? (isRTL ? 'flex-start' : 'flex-end') : (isRTL ? 'flex-end' : 'flex-start'),
                  maxWidth: '80%',
                  backgroundColor: m.fromMe ? colors.primary.green : colors.background.light,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  borderRadius: 16,
                  marginBottom: 8,
                }}
              >
                <Text style={{ fontSize: 13, color: m.fromMe ? '#fff' : colors.text.dark }}>
                  {m.text}
                </Text>
                <Text
                  style={{
                    fontSize: 9,
                    color: m.fromMe ? 'rgba(255,255,255,0.8)' : colors.text.gray,
                    marginTop: 4,
                    textAlign: m.fromMe ? 'right' : 'left',
                  }}
                >
                  {m.time}
                </Text>
              </View>
            ))}
          </ScrollView>

          <View
            style={{
              flexDirection: flexDir,
              padding: 12,
              gap: 8,
              borderTopWidth: 1,
              borderTopColor: colors.border.light,
              backgroundColor: colors.background.white,
            }}
          >
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={t('typeMessage')}
              placeholderTextColor={colors.text.gray}
              style={{
                flex: 1,
                paddingHorizontal: 12,
                paddingVertical: 10,
                backgroundColor: colors.background.light,
                borderRadius: 20,
                fontSize: 13,
                color: colors.text.dark,
                textAlign,
              }}
            />
            <TouchableOpacity
              onPress={() => {
                if (!draft.trim()) return;
                setThread((p) => [
                  ...p,
                  { id: `m${p.length + 1}`, fromMe: true, text: draft.trim(), time: 'الآن' },
                ]);
                setDraft('');
              }}
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: colors.primary.green,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 18 }}>{isRTL ? '➤' : '➤'}</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.light }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }}>
        <View style={{ marginTop: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.dark, textAlign }}>
            {t('messages')}
          </Text>
        </View>

        {CONVERSATIONS.length === 0 ? (
          <Card style={{ paddingVertical: 60, alignItems: 'center' }}>
            <Text style={{ fontSize: 36 }}>💬</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark, marginTop: 12 }}>
              {t('noMessages')}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.gray, marginTop: 4 }}>
              {t('noMessagesDesc')}
            </Text>
          </Card>
        ) : (
          <Card style={{ padding: 0 }}>
            {CONVERSATIONS.map((conv, idx) => {
              const cleaner = CLEANERS.find((c) => c.id === conv.cleanerId);
              if (!cleaner) return null;
              return (
                <TouchableOpacity
                  key={conv.id}
                  onPress={() => setActiveId(conv.id)}
                  style={{
                    flexDirection: flexDir,
                    alignItems: 'center',
                    padding: 14,
                    gap: 12,
                    borderBottomWidth: idx < CONVERSATIONS.length - 1 ? 1 : 0,
                    borderBottomColor: colors.border.light,
                  }}
                >
                  <View style={{ position: 'relative' }}>
                    <Image
                      source={{ uri: cleaner.avatar }}
                      style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: colors.background.light }}
                    />
                    {conv.online && (
                      <View
                        style={{
                          position: 'absolute',
                          bottom: 2,
                          right: 2,
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: colors.status.success,
                          borderWidth: 2,
                          borderColor: colors.background.white,
                        }}
                      />
                    )}
                  </View>
                  <View style={{ flex: 1, alignItems: textAlign === 'right' ? 'flex-end' : 'flex-start' }}>
                    <View style={{ flexDirection: flexDir, alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <Text style={{ fontSize: 14, fontWeight: '700', color: colors.text.dark }}>
                        {cleaner.name}
                      </Text>
                      <Text style={{ fontSize: 10, color: colors.text.gray }}>{conv.time}</Text>
                    </View>
                    <View style={{ flexDirection: flexDir, alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: 4 }}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: conv.unread > 0 ? colors.text.dark : colors.text.gray,
                          fontWeight: conv.unread > 0 ? '600' : '400',
                          flex: 1,
                          textAlign,
                        }}
                        numberOfLines={1}
                      >
                        {language === 'ar' ? conv.lastMessageAr : conv.lastMessageEn}
                      </Text>
                      {conv.unread > 0 && (
                        <View
                          style={{
                            backgroundColor: colors.primary.green,
                            borderRadius: 10,
                            minWidth: 20,
                            height: 20,
                            paddingHorizontal: 6,
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginHorizontal: 6,
                          }}
                        >
                          <Text style={{ fontSize: 10, color: '#fff', fontWeight: '700' }}>
                            {conv.unread}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
