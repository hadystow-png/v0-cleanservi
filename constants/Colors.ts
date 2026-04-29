export type ThemeMode = 'light' | 'dark';

export interface ColorPalette {
  primary: {
    blue: string;
    green: string;
    darkGreen: string;
    teal: string;
    lightBlue: string;
  };
  secondary: {
    navy: string;
    yellow: string;
    orange: string;
    purple: string;
  };
  background: {
    white: string;
    light: string;
    lightTeal: string;
    lightBlue: string;
  };
  text: {
    dark: string;
    gray: string;
    light: string;
  };
  border: {
    light: string;
    medium: string;
  };
  status: {
    success: string;
    error: string;
    warning: string;
    info: string;
  };
  gradient: {
    blueToTeal: string[];
    greenToTeal: string[];
  };
}

export const lightColors: ColorPalette = {
  primary: {
    blue: '#3B82F6',
    green: '#10B981',
    darkGreen: '#06A05C',
    teal: '#06B6D4',
    lightBlue: '#5B6FFF',
  },
  secondary: {
    navy: '#1F2937',
    yellow: '#FCD34D',
    orange: '#F59E0B',
    purple: '#A855F7',
  },
  background: {
    white: '#FFFFFF',
    light: '#F3F4F6',
    lightTeal: '#ECFDF5',
    lightBlue: '#F0F9FF',
  },
  text: {
    dark: '#4B5563',
    gray: '#9CA3AF',
    light: '#D1D5DB',
  },
  border: {
    light: '#E5E7EB',
    medium: '#D1D5DB',
  },
  status: {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  gradient: {
    blueToTeal: ['#3B82F6', '#06B6D4'],
    greenToTeal: ['#10B981', '#06B6D4'],
  },
};

export const darkColors: ColorPalette = {
  primary: {
    blue: '#60A5FA',
    green: '#34D399',
    darkGreen: '#10B981',
    teal: '#22D3EE',
    lightBlue: '#818CF8',
  },
  secondary: {
    navy: '#F9FAFB',
    yellow: '#FCD34D',
    orange: '#FB923C',
    purple: '#C084FC',
  },
  background: {
    white: '#1F2937',
    light: '#111827',
    lightTeal: '#064E3B',
    lightBlue: '#1E3A8A',
  },
  text: {
    dark: '#F9FAFB',
    gray: '#9CA3AF',
    light: '#6B7280',
  },
  border: {
    light: '#374151',
    medium: '#4B5563',
  },
  status: {
    success: '#34D399',
    error: '#F87171',
    warning: '#FBBF24',
    info: '#60A5FA',
  },
  gradient: {
    blueToTeal: ['#60A5FA', '#22D3EE'],
    greenToTeal: ['#34D399', '#22D3EE'],
  },
};

// Backwards-compatible default export = light palette.
export default lightColors;
