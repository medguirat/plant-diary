import { useColorScheme } from 'react-native';

const light = {
  background: '#F3F7F2',
  card: '#FFFFFF',
  text: '#1B2A1F',
  muted: '#6B7C6F',
  border: '#DCE6DB',
  primary: '#2E7D4F',
  onPrimary: '#FFFFFF',
  water: '#2F80C9',
  waterSoft: '#DCEBF9',
  danger: '#C0392B',
  input: '#FFFFFF',
};

const dark: typeof light = {
  background: '#0F1A13',
  card: '#18261D',
  text: '#E8F1EA',
  muted: '#93A89A',
  border: '#27392D',
  primary: '#4CAF77',
  onPrimary: '#08150D',
  water: '#6DB3F2',
  waterSoft: '#16324A',
  danger: '#E5675A',
  input: '#1F3025',
};

export type Theme = typeof light;

// Dark mode (bonus): the colors follow the phone setting automatically.
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}
