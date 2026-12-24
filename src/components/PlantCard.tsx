import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/colors';
import PlantPhoto from './PlantPhoto';
import { Plant } from '../types/plant';
import { needsWater } from '../utils/watering';

// Typed props: the component only accepts what is declared here.
type PlantCardProps = {
  plant: Plant;
  onPress: () => void;
};

// One row of the list on the home screen.
export default function PlantCard({ plant, onPress }: PlantCardProps) {
  const theme = useTheme();
  const thirsty = needsWater(plant);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <PlantPhoto uri={plant.photoUri} size={76} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
          {plant.name}
        </Text>
        <Text style={[styles.place, { color: theme.muted }]} numberOfLines={1}>
          📍 {plant.place}
        </Text>
        {thirsty && (
          <View style={[styles.badge, { backgroundColor: theme.waterSoft }]}>
            <Text style={[styles.badgeText, { color: theme.water }]}>💧 Needs water</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  info: { flex: 1, marginLeft: 14 },
  name: { fontSize: 18, fontWeight: '700' },
  place: { fontSize: 14, marginTop: 2 },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: { fontSize: 13, fontWeight: '700' },
});
