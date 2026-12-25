import { Directory, File, Paths } from 'expo-file-system';

// The camera gives a temporary file (cache) that the system can delete later.
// We copy it into the app's permanent document folder so the photo is still there
// after closing and reopening the app.
export function keepPhoto(tempUri: string): string {
  if (!tempUri) return '';
  try {
    const folder = new Directory(Paths.document, 'plants');
    folder.create({ idempotent: true });
    const source = new File(tempUri);
    const target = new File(folder, `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.jpg`);
    source.copy(target);
    return target.uri;
  } catch {
    // If the copy fails, keep the temporary uri: the app still works.
    return tempUri;
  }
}

// Delete the photo file when a plant is removed (cleanup, never crashes).
export function deletePhoto(uri: string): void {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // ignore
  }
}
