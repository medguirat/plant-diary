import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import { usePlants } from '../context/PlantsContext';
import { useTheme } from '../theme/colors';

// Screen 2: Add a plant.
export default function AddPlantScreen() {
  const theme = useTheme();
  const { addPlant } = usePlants();

  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState('7');
  const [daysAgo, setDaysAgo] = useState('0'); // 0 = watered today
  const [photoUri, setPhotoUri] = useState('');
  const [error, setError] = useState('');
  const [photoMessage, setPhotoMessage] = useState('');

  // Take a photo with the camera. If the permission is refused we show a message
  // and the app keeps working (the photo is optional).
  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setPhotoMessage('Camera permission refused. You can choose a photo from the gallery instead.');
        return;
      }
      setPhotoMessage('');
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.6,
      });
      if (!result.canceled) setPhotoUri(result.assets[0].uri);
    } catch {
      setPhotoMessage('The camera could not be opened. You can choose a photo from the gallery instead.');
    }
  };

  // Gallery (offered in addition to the camera).
  const pickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.6,
      });
      if (!result.canceled) {
        setPhotoMessage('');
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      setPhotoMessage('The gallery could not be opened. The plant can still be saved without a photo.');
    }
  };

  // Validation: refuse an empty name, an empty place, or a bad number of days.
  const save = () => {
    const days = Number(everyDays);
    const ago = Number(daysAgo);
    if (name.trim() === '') {
      setError('Please enter a name for the plant.');
      return;
    }
    if (place.trim() === '') {
      setError('Please enter the place of the plant (for example "Bedroom window").');
      return;
    }
    if (!Number.isInteger(days) || days < 1) {
      setError('Watering frequency must be a whole number of days, at least 1.');
      return;
    }
    if (daysAgo.trim() === '' || !Number.isInteger(ago) || ago < 0) {
      setError('Last watered must be a whole number of days ago (0 means today).');
      return;
    }
    setError('');
    addPlant({
      name: name.trim(),
      place: place.trim(),
      everyDays: days,
      lastWatered: Date.now() - ago * 24 * 60 * 60 * 1000,
      photoUri,
    });
    router.back(); // return to the list
  };

  const inputStyle = [
    styles.input,
    { backgroundColor: theme.input, borderColor: theme.border, color: theme.text },
  ];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.label, { color: theme.text }]}>Name</Text>
        <TextInput
          style={inputStyle}
          value={name}
          onChangeText={setName}
          placeholder="Monstera"
          placeholderTextColor={theme.muted}
        />

        <Text style={[styles.label, { color: theme.text }]}>Place</Text>
        <TextInput
          style={inputStyle}
          value={place}
          onChangeText={setPlace}
          placeholder="Bedroom window"
          placeholderTextColor={theme.muted}
        />

        <Text style={[styles.label, { color: theme.text }]}>Water every (days)</Text>
        <TextInput
          style={inputStyle}
          value={everyDays}
          onChangeText={setEveryDays}
          keyboardType="number-pad"
          placeholder="7"
          placeholderTextColor={theme.muted}
        />

        <Text style={[styles.label, { color: theme.text }]}>Last watered (days ago, 0 = today)</Text>
        <TextInput
          style={inputStyle}
          value={daysAgo}
          onChangeText={setDaysAgo}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={theme.muted}
        />

        <Text style={[styles.label, { color: theme.text }]}>Photo</Text>
        {photoUri !== '' && <Image source={{ uri: photoUri }} style={styles.preview} />}
        <View style={styles.row}>
          <View style={styles.flex}>
            <AppButton title="📷 Camera" onPress={takePhoto} variant="secondary" />
          </View>
          <View style={styles.flex}>
            <AppButton title="🖼 Gallery" onPress={pickFromGallery} variant="secondary" />
          </View>
        </View>
        {photoMessage !== '' && (
          <Text style={[styles.hint, { color: theme.danger }]}>{photoMessage}</Text>
        )}

        {error !== '' && <Text style={[styles.error, { color: theme.danger }]}>{error}</Text>}

        <View style={styles.save}>
          <AppButton title="Save plant" onPress={save} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
  label: { fontSize: 15, fontWeight: '700', marginTop: 16, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  preview: { width: '100%', aspectRatio: 1, borderRadius: 16, marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  hint: { marginTop: 10, fontSize: 14 },
  error: { marginTop: 18, fontSize: 15, fontWeight: '600' },
  save: { marginTop: 24 },
});
