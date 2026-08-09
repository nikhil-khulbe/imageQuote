/**
 * Second screen — shown after language selection. Lets the user pick an
 * Occasion, Mood and Background, then tap Generate to enter the app.
 *
 * @format
 */

import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Dropdown from './Dropdown';
import Header from './Header';
import { useLanguage } from './LanguageContext';
import {
  BACKGROUND_KEYS,
  DEFAULT_SELECTIONS,
  MOOD_KEYS,
  OCCASION_KEYS,
  type BackgroundKey,
  type MoodKey,
  type OccasionKey,
  type Selections,
} from './SelectionOptions';

interface SelectionScreenProps {
  onGenerate: (selections: Selections) => void;
}

function SelectionScreen({ onGenerate }: SelectionScreenProps) {
  const { t } = useLanguage();
  const [occasion, setOccasion] = useState<OccasionKey>(
    DEFAULT_SELECTIONS.occasion,
  );
  const [mood, setMood] = useState<MoodKey>(DEFAULT_SELECTIONS.mood);
  const [background, setBackground] = useState<BackgroundKey>(
    DEFAULT_SELECTIONS.background,
  );

  const occasionOptions = OCCASION_KEYS.map(key => ({
    key,
    label: t.occasionLabels[key],
  }));
  const moodOptions = MOOD_KEYS.map(key => ({
    key,
    label: t.moodLabels[key],
  }));
  const backgroundOptions = BACKGROUND_KEYS.map(key => ({
    key,
    label: t.backgroundLabels[key],
  }));

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Header />

      <View style={styles.main}>
        <View style={styles.content}>
          <Text style={styles.title}>{t.selectionTitle}</Text>
          <Text style={styles.prompt}>{t.selectionPrompt}</Text>

          <View style={styles.form}>
            <Dropdown
              label={t.occasionField}
              options={occasionOptions}
              selectedKey={occasion}
              onSelect={key => setOccasion(key as OccasionKey)}
            />
            <Dropdown
              label={t.moodField}
              options={moodOptions}
              selectedKey={mood}
              onSelect={key => setMood(key as MoodKey)}
            />
            <Dropdown
              label={t.backgroundField}
              options={backgroundOptions}
              selectedKey={background}
              onSelect={key => setBackground(key as BackgroundKey)}
            />
          </View>

          <TouchableOpacity
            style={styles.generateButton}
            onPress={() => onGenerate({ occasion, mood, background })}>
            <Text style={styles.generateButtonText}>{t.generate}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ff',
    alignItems: 'center',
  },
  main: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2d2d2d',
    textAlign: 'center',
  },
  prompt: {
    marginTop: 8,
    fontSize: 15,
    color: '#6b6b6b',
    textAlign: 'center',
  },
  form: {
    width: '100%',
    marginTop: 28,
  },
  generateButton: {
    marginTop: 8,
    width: '100%',
    backgroundColor: '#6c5ce7',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SelectionScreen;
