import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme/colors';

type AppButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
};

// One reusable button for the whole app, so every screen looks the same.
export default function AppButton({ title, onPress, variant = 'primary' }: AppButtonProps) {
  const theme = useTheme();

  const background = variant === 'primary' ? theme.primary : 'transparent';
  const color =
    variant === 'primary' ? theme.onPrimary : variant === 'danger' ? theme.danger : theme.primary;
  const borderColor = variant === 'primary' ? theme.primary : variant === 'danger' ? theme.danger : theme.border;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background, borderColor, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Text style={[styles.text, { color }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  text: { fontSize: 16, fontWeight: '700' },
});
