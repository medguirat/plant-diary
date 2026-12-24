import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/colors';

type PlantPhotoProps = {
  uri: string;
  size: number;
  radius?: number;
};

// Shows the photo, or a plant emoji when there is no photo.
export default function PlantPhoto({ uri, size, radius = 12 }: PlantPhotoProps) {
  const theme = useTheme();
  const box = { width: size, height: size, borderRadius: radius, backgroundColor: theme.border };

  if (!uri) {
    return (
      <View style={[box, styles.center]}>
        <Text style={{ fontSize: size / 2.5 }}>🪴</Text>
      </View>
    );
  }
  return <Image source={{ uri }} style={box} />;
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});
