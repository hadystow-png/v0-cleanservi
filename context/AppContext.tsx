import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager, Platform } from 'react-native';
import { ColorPalette, darkColors, lightColors, ThemeMode } from '../constants/Colors';
import { Language, translations, TranslationKey } from '../constants/translations';

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  isDefault?: boolean;
  type?: 'home' | 'work' | 'other';
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface BookingState {
  step: number;
  addressId: string;
  address: string;
  latitude: number;
  longitude: number;
  date: string;
  time: string;
  cleanerId: string;
  service: string;
  price: number;
}

const INITIAL_BOOKING: BookingState = {
  step: 1,
  addressId: '',
  address: '',
  latitude: 0,
  longitude: 0,
  date: '',
  time: '',
  cleanerId: '',
  service: '',
  price: 0,
};

const DEFAULT_LOCATION: UserLocation = {
  // Riyadh as fallback
  latitude: 24.7136,
  longitude: 46.6753,
  address: '',
};

const STORAGE_KEYS = {
  theme: '@nfdh_theme',
  language: '@nfdh_language',
  addresses: '@nfdh_addresses',
};

interface AppContextType {
  // theme
  theme: ThemeMode;
  colors: ColorPalette;
  setTheme: (m: ThemeMode) => void;
  toggleTheme: () => void;
  // i18n
  language: Language;
  setLanguage: (l: Language) => void;
  isRTL: boolean;
  t: (key: TranslationKey) => string;
  dir: 'rtl' | 'ltr';
  flexDir: 'row' | 'row-reverse';
  textAlign: 'left' | 'right';
  // location
  location: UserLocation;
  locationLoading: boolean;
  locationError: string | null;
  requestLocation: () => Promise<UserLocation | null>;
  reverseGeocode: (lat: number, lng: number) => Promise<string>;
  // addresses
  addresses: SavedAddress[];
  addAddress: (a: Omit<SavedAddress, 'id'>) => SavedAddress;
  updateAddress: (id: string, patch: Partial<SavedAddress>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  // booking
  booking: BookingState;
  updateBooking: (updates: Partial<BookingState>) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetBooking: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'home-1',
    label: 'home_address',
    address: 'حي الياسمين، شارع الأمير سلطان، الرياض',
    latitude: 24.7741,
    longitude: 46.7383,
    isDefault: true,
    type: 'home',
  },
  {
    id: 'work-1',
    label: 'work',
    address: 'حي العليا، طريق الملك فهد، الرياض',
    latitude: 24.6924,
    longitude: 46.6859,
    type: 'work',
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [language, setLanguageState] = useState<Language>('ar');
  const [addresses, setAddresses] = useState<SavedAddress[]>(DEFAULT_ADDRESSES);
  const [location, setLocation] = useState<UserLocation>(DEFAULT_LOCATION);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingState>(INITIAL_BOOKING);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted prefs
  useEffect(() => {
    (async () => {
      try {
        const [savedTheme, savedLang, savedAddr] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.theme),
          AsyncStorage.getItem(STORAGE_KEYS.language),
          AsyncStorage.getItem(STORAGE_KEYS.addresses),
        ]);
        if (savedTheme === 'light' || savedTheme === 'dark') setThemeState(savedTheme);
        if (savedLang === 'ar' || savedLang === 'en') setLanguageState(savedLang);
        if (savedAddr) {
          try {
            const parsed = JSON.parse(savedAddr);
            if (Array.isArray(parsed)) setAddresses(parsed);
          } catch {}
        }
      } catch {}
      setHydrated(true);
    })();
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.theme, theme).catch(() => {});
  }, [theme, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.language, language).catch(() => {});
  }, [language, hydrated]);
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses)).catch(() => {});
  }, [addresses, hydrated]);

  // Apply RTL on web via document direction (no app reload needed)
  useEffect(() => {
    const isRTL = language === 'ar';
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', language);
    }
    // For native we don't force-restart; we handle direction per-component via flexDir.
    try {
      I18nManager.allowRTL(true);
    } catch {}
  }, [language]);

  const setTheme = useCallback((m: ThemeMode) => setThemeState(m), []);
  const toggleTheme = useCallback(() => setThemeState((p) => (p === 'light' ? 'dark' : 'light')), []);

  const setLanguage = useCallback((l: Language) => setLanguageState(l), []);

  const t = useCallback(
    (key: TranslationKey) => {
      const dict = translations[language] as Record<string, string>;
      return dict[key] ?? translations.ar[key] ?? String(key);
    },
    [language],
  );

  // Reverse geocode using free Nominatim (OpenStreetMap). No API key required.
  const reverseGeocode = useCallback(
    async (lat: number, lng: number): Promise<string> => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=${language}&zoom=18`,
          {
            headers: { 'Accept': 'application/json' },
          },
        );
        if (!res.ok) return '';
        const data = await res.json();
        return data?.display_name || '';
      } catch {
        return '';
      }
    },
    [language],
  );

  const requestLocation = useCallback(async (): Promise<UserLocation | null> => {
    setLocationLoading(true);
    setLocationError(null);
    return new Promise((resolve) => {
      const handle = async (lat: number, lng: number) => {
        const address = await reverseGeocode(lat, lng);
        const next: UserLocation = { latitude: lat, longitude: lng, address };
        setLocation(next);
        setLocationLoading(false);
        resolve(next);
      };
      const fail = (msg: string) => {
        setLocationError(msg);
        setLocationLoading(false);
        resolve(null);
      };

      if (Platform.OS === 'web') {
        if (typeof navigator !== 'undefined' && navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => handle(pos.coords.latitude, pos.coords.longitude),
            (err) => fail(err.message || 'denied'),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
          );
        } else {
          fail('unsupported');
        }
      } else {
        // For native we'd use expo-location; for now resolve to default to keep build clean.
        fail('native_unsupported');
      }
    });
  }, [reverseGeocode]);

  // Auto-request once on web (silent if denied)
  useEffect(() => {
    if (!hydrated) return;
    if (Platform.OS === 'web') {
      requestLocation().catch(() => {});
    }
  }, [hydrated, requestLocation]);

  const addAddress = useCallback((a: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = { ...a, id: `addr-${Date.now()}` };
    setAddresses((prev) => {
      const willBeDefault = prev.length === 0 || a.isDefault;
      const next = prev.map((x) => (willBeDefault ? { ...x, isDefault: false } : x));
      return [...next, { ...newAddr, isDefault: willBeDefault || false }];
    });
    return newAddr;
  }, []);

  const updateAddress = useCallback((id: string, patch: Partial<SavedAddress>) => {
    setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }, []);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => {
      const filtered = prev.filter((a) => a.id !== id);
      if (filtered.length && !filtered.some((a) => a.isDefault)) {
        filtered[0].isDefault = true;
      }
      return filtered;
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }, []);

  const updateBooking = useCallback((updates: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...updates }));
  }, []);
  const nextStep = useCallback(() => setBooking((p) => ({ ...p, step: Math.min(p.step + 1, 4) })), []);
  const previousStep = useCallback(() => setBooking((p) => ({ ...p, step: Math.max(p.step - 1, 1) })), []);
  const resetBooking = useCallback(() => setBooking(INITIAL_BOOKING), []);

  const isRTL = language === 'ar';
  const colors = theme === 'dark' ? darkColors : lightColors;

  const value = useMemo<AppContextType>(
    () => ({
      theme,
      colors,
      setTheme,
      toggleTheme,
      language,
      setLanguage,
      isRTL,
      t,
      dir: isRTL ? 'rtl' : 'ltr',
      flexDir: isRTL ? 'row-reverse' : 'row',
      textAlign: isRTL ? 'right' : 'left',
      location,
      locationLoading,
      locationError,
      requestLocation,
      reverseGeocode,
      addresses,
      addAddress,
      updateAddress,
      removeAddress,
      setDefaultAddress,
      booking,
      updateBooking,
      nextStep,
      previousStep,
      resetBooking,
    }),
    [
      theme,
      colors,
      setTheme,
      toggleTheme,
      language,
      setLanguage,
      isRTL,
      t,
      location,
      locationLoading,
      locationError,
      requestLocation,
      reverseGeocode,
      addresses,
      addAddress,
      updateAddress,
      removeAddress,
      setDefaultAddress,
      booking,
      updateBooking,
      nextStep,
      previousStep,
      resetBooking,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// Backwards-compatible booking hook (replaces old useBooking)
export function useBooking() {
  const { booking, updateBooking, nextStep, previousStep, resetBooking } = useApp();
  return { booking, updateBooking, nextStep, previousStep, resetBooking };
}
