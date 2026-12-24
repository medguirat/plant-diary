import { router } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import PlantCard from '../components/PlantCard';
import { usePlants } from '../context/PlantsContext';
import { useTheme } from '../theme/colors';
import { sortByThirst } from '../utils/watering';

// Screen 1: My plants (home).
export default function HomeScreen() {
  const theme = useTheme();
  const { plants, loading } = usePlants();

  // Loading message while AsyncStorage is being read.
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.message, { color: theme.muted }]}>Loading your plants…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={sortByThirst(plants)}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => (
          <PlantCard plant={item} onPress={() => router.push(`/plant/${item.id}`)} />
        )}
        contentContainerStyle={plants.length === 0 ? styles.emptyContainer : styles.list}
        // Message when the list is empty.
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emoji}>🌱</Text>
            <Text style={[styles.title, { color: theme.text }]}>No plants yet</Text>
            <Text style={[styles.message, { color: theme.muted }]}>
              Add your first plant to start your diary.
            </Text>
          </View>
        }
      />
      <View style={styles.footer}>
        <AppButton title="+ Add a plant" onPress={() => router.push('/add')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16 },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 56, marginBottom: 8 },
  title: { fontSize: 20, fontWeight: '700' },
  message: { fontSize: 15, marginTop: 8, textAlign: 'center' },
  footer: { padding: 16, paddingBottom: 28 },
});
