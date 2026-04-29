import React from 'react';
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationIndependentTree, NavigationContainer } from '@react-navigation/native';
import { Text, View } from 'react-native';
import { useApp } from '../../context/AppContext';
import HomeScreen from './home';
import BookingScreen from './booking';
import OffersScreen from './offers';
import MessagesScreen from './messages';
import ProfileScreen from './profile';

const Tab = createBottomTabNavigator();

const ICONS: Record<string, string> = {
  home: '🏠',
  bookings: '📋',
  offers: '🎁',
  messages: '💬',
  profile: '👤',
};

function TabIcon({ name, focused, color }: { name: string; focused: boolean; color: string }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.7 }}>{ICONS[name]}</Text>
      {focused && (
        <View
          style={{
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: color,
            marginTop: 2,
          }}
        />
      )}
    </View>
  );
}

export default function TabsLayout() {
  const { colors, t, theme } = useApp();

  const screenOptions = (name: string): BottomTabNavigationOptions => ({
    headerShown: false,
    tabBarActiveTintColor: colors.primary.green,
    tabBarInactiveTintColor: colors.text.gray,
    tabBarStyle: {
      backgroundColor: colors.background.white,
      borderTopColor: colors.border.light,
      borderTopWidth: 1,
      paddingBottom: 8,
      paddingTop: 8,
      height: 64,
    },
    tabBarLabelStyle: {
      fontSize: 11,
      marginTop: 2,
      fontWeight: '600',
    },
    tabBarIcon: ({ focused, color }) => (
      <TabIcon name={name} focused={focused} color={color} />
    ),
  });

  return (
    <NavigationIndependentTree>
      <NavigationContainer
        key={theme + '-' + colors.primary.green}
        theme={{
          dark: theme === 'dark',
          colors: {
            primary: colors.primary.green,
            background: colors.background.white,
            card: colors.background.white,
            text: colors.text.dark,
            border: colors.border.light,
            notification: colors.primary.green,
          },
          fonts: {
            regular: { fontFamily: 'System', fontWeight: '400' },
            medium: { fontFamily: 'System', fontWeight: '500' },
            bold: { fontFamily: 'System', fontWeight: '700' },
            heavy: { fontFamily: 'System', fontWeight: '900' },
          } as any,
        }}
      >
        <Tab.Navigator>
          <Tab.Screen
            name="home"
            component={HomeScreen}
            options={{ ...screenOptions('home'), title: t('home'), tabBarLabel: t('home') }}
          />
          <Tab.Screen
            name="bookings"
            component={BookingScreen}
            options={{ ...screenOptions('bookings'), title: t('bookings'), tabBarLabel: t('bookings') }}
          />
          <Tab.Screen
            name="offers"
            component={OffersScreen}
            options={{ ...screenOptions('offers'), title: t('offers'), tabBarLabel: t('offers') }}
          />
          <Tab.Screen
            name="messages"
            component={MessagesScreen}
            options={{ ...screenOptions('messages'), title: t('messages'), tabBarLabel: t('messages') }}
          />
          <Tab.Screen
            name="profile"
            component={ProfileScreen}
            options={{ ...screenOptions('profile'), title: t('profile'), tabBarLabel: t('profile') }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
}
