import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Platform, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import AppButton from '../../components/AppButton';
import PlantPhoto from '../../components/PlantPhoto';
import { usePlants } from '../../context/PlantsContext';
import { useTheme } from '../../theme/colors';
import { lastWateredText, needsWater, nextWateringText } from '../../utils/watering';

// Screen 3: Plant page. The [id] in the file name is the dynamic part of the route.
export default function PlantScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, waterPlant, removePlant } = usePlants();

  // Find the plant that matches the id in the route.
  const plant = plants.find((p) => p.id === id);

  // After "Remove" the plant no longer exists for a moment: show nothing instead of crashing.
  if (!plant) {
    return (
      <View style={styles.center}>
        <Text style={{ color: theme.muted }}>This plant does not exist.</Text>
      </View>
    );
  }

  const thirsty = needsWater(plant);

  const shareMessage = `Meet my plant ${plant.name} 🪴 It lives at "${plant.place}" and I water it every ${plant.everyDays} days.`;

  const share = async () => {
    try {
      await Share.share({ message: shareMessage });
    } catch {
      // Some browsers have no share feature: show the text instead of failing.
      if (Platform.OS === 'web') window.alert(shareMessage);
    }
  };

  const doRemove = () => {
    router.back(); // go back to the list first
    removePlant(plant.id);
  };

  // Remove with a confirmation.
  // Alert.alert with buttons does nothing on web, so the browser confirm box is used there.
  const confirmRemove = () => {
    const question = `${plant.name} will be deleted from your diary.`;
    if (Platform.OS === 'web') {
      if (window.confirm(`Remove this plant?\n${question}`)) doRemove();
      return;
    }
    Alert.alert('Remove this plant?', question, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: doRemove },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.photo}>
        <PlantPhoto uri={plant.photoUri} size={240} radius={24} />
      </View>

      <Text style={[styles.name, { color: theme.text }]}>{plant.name}</Text>
      <Text style={[styles.place, { color: theme.muted }]}>📍 {plant.place}</Text>

      {/* Banner shown only when the plant is late for watering. */}
      {thirsty && (
        <View style={[styles.alert, { backgroundColor: theme.waterSoft, borderColor: theme.water }]}>
          <Text style={[styles.alertTitle, { color: theme.water }]}>💧 This plant needs water</Text>
          <Text style={[styles.alertText, { color: theme.text }]}>
            Last watered {lastWateredText(plant).toLowerCase()}. Water it, then press "Watered today".
          </Text>
        </View>
      )}

      <View style={[styles.details, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Row label="Watering" value={`Every ${plant.everyDays} days`} />
        <Row label="Last watered" value={lastWateredText(plant)} />
        <Row label="Next watering" value={nextWateringText(plant)} />
      </View>

      <View style={styles.buttons}>
        <AppButton
          title="💧 Watered today"
          onPress={() => waterPlant(plant.id)}
          variant={thirsty ? 'primary' : 'secondary'}
        />
        <AppButton title="Share" onPress={share} variant="secondary" />
        <AppButton title="Remove" onPress={confirmRemove} variant="danger" />
      </View>
    </ScrollView>
  );
}

// Small helper component used only on this screen.
function Row({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Text style={{ color: theme.muted, fontSize: 15 }}>{label}</Text>
      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '700' }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, alignItems: 'center' },
  photo: { marginTop: 8, marginBottom: 16 },
  name: { fontSize: 28, fontWeight: '800' },
  place: { fontSize: 16, marginTop: 4 },
  alert: { width: '100%', borderWidth: 1.5, borderRadius: 16, padding: 14, marginTop: 16, gap: 4 },
  alertTitle: { fontSize: 16, fontWeight: '800' },
  alertText: { fontSize: 14 },
  details: { width: '100%', borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 20, gap: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  buttons: { width: '100%', marginTop: 24, gap: 12 },
});
