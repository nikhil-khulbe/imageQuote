/**
 * Random Image + Text App
 *
 * @format
 */

import { useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import Share from 'react-native-share';
import { captureRef } from 'react-native-view-shot';
import Header from './Header';
import { LanguageProvider, useLanguage } from './LanguageContext';
import LanguageSelectScreen from './LanguageSelectScreen';
import SelectionScreen from './SelectionScreen';
import { BACKGROUND_COLORS, type Selections } from './SelectionOptions';

function randomSeed(): number {
  return Math.floor(Math.random() * 100000);
}

function randomTextIndex(currentIndex: number, length: number): number {
  if (length === 1) return 0;
  let next = currentIndex;
  while (next === currentIndex) {
    next = Math.floor(Math.random() * length);
  }
  return next;
}

const TEXT_COLORS = [
  '#ffffff',
  '#2d2d2d',
  '#ffeaa7',
  '#ff7675',
  '#74b9ff',
  '#55efc4',
  '#fd79a8',
  '#a29bfe',
];

function randomColorIndex(currentIndex: number): number {
  if (TEXT_COLORS.length === 1) return 0;
  let next = currentIndex;
  while (next === currentIndex) {
    next = Math.floor(Math.random() * TEXT_COLORS.length);
  }
  return next;
}

const FONT_SIZES = [16, 18, 20, 24, 28, 32];

const FONT_FAMILIES = [
  undefined,
  Platform.select({ ios: 'Georgia', android: 'serif', default: undefined }),
  Platform.select({ ios: 'Courier', android: 'monospace', default: undefined }),
  Platform.select({
    ios: 'Avenir Next',
    android: 'sans-serif-medium',
    default: undefined,
  }),
  Platform.select({
    ios: 'Futura',
    android: 'sans-serif-condensed',
    default: undefined,
  }),
];

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <Root />
      </LanguageProvider>
    </SafeAreaProvider>
  );
}

function Root() {
  const { language } = useLanguage();
  const [selections, setSelections] = useState<Selections | null>(null);

  if (!language) {
    return <LanguageSelectScreen />;
  }
  if (!selections) {
    return <SelectionScreen onGenerate={setSelections} />;
  }
  return <AppContent selections={selections} />;
}

function AppContent({ selections }: { selections: Selections }) {
  const { t } = useLanguage();
  const [seed, setSeed] = useState(randomSeed());
  const [textIndex, setTextIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [fontSizeIndex, setFontSizeIndex] = useState(2);
  const [fontFamilyIndex, setFontFamilyIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sharing, setSharing] = useState(false);
  const snapshotRef = useRef<View>(null);

  const captionPool = useMemo(() => {
    const occasionPool =
      selections.occasion === 'general' ? [] : t.occasionTexts[selections.occasion];
    const moodPool = selections.mood === 'any' ? [] : t.moodTexts[selections.mood];
    const combined = [...occasionPool, ...moodPool];
    return combined.length > 0 ? combined : t.texts;
  }, [t, selections]);

  const backgroundColor = BACKGROUND_COLORS[selections.background];

  const changeImage = () => {
    setLoading(true);
    setSeed(randomSeed());
  };

  const changeText = () => {
    setTextIndex(current => randomTextIndex(current, captionPool.length));
  };

  const changeTextColor = () => {
    setColorIndex(current => randomColorIndex(current));
  };

  const changeFontSize = () => {
    setFontSizeIndex(current => (current + 1) % FONT_SIZES.length);
  };

  const changeFontType = () => {
    setFontFamilyIndex(current => (current + 1) % FONT_FAMILIES.length);
  };

  const regenerate = () => {
    setLoading(true);
    setSeed(randomSeed());
    setTextIndex(current => randomTextIndex(current, captionPool.length));
  };

  const imageUrl = `https://picsum.photos/seed/${seed}/500/500`;

  const shareCard = async () => {
    if (loading || !snapshotRef.current) {
      return;
    }
    setSharing(true);
    try {
      const uri = await captureRef(snapshotRef, {
        format: 'jpg',
        quality: 0.92,
      });
      const fileUri = uri.startsWith('file://') ? uri : `file://${uri}`;

      await Share.open({
        title: t.shareTitle,
        url: fileUri,
        type: 'image/jpeg',
        failOnCancel: false,
      });
    } catch (error) {
      Alert.alert(t.shareFailed, String(error));
    } finally {
      setSharing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Header />

      <View style={styles.main}>
        <View style={styles.card}>
          <View style={styles.photoFrame}>
            <View
              style={[styles.imageWrapper, { backgroundColor }]}
              ref={snapshotRef}
              collapsable={false}>
              {loading && (
                <ActivityIndicator
                  style={StyleSheet.absoluteFill}
                  size="large"
                  color="#6c5ce7"
                />
              )}
              <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                onLoadStart={() => setLoading(true)}
                onLoadEnd={() => setLoading(false)}
              />
              <View style={styles.captionOverlay}>
                <Text
                  style={[
                    styles.caption,
                    {
                      color: TEXT_COLORS[colorIndex],
                      fontSize: FONT_SIZES[fontSizeIndex],
                      fontFamily: FONT_FAMILIES[fontFamilyIndex],
                    },
                  ]}>
                  {captionPool[textIndex]}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.buttonGrid}>
          <TouchableOpacity style={styles.button} onPress={changeImage}>
            <Text style={styles.buttonText}>{t.changeImage}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={changeText}>
            <Text style={styles.buttonText}>{t.changeText}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.colorButton]}
            onPress={changeTextColor}>
            <Text style={styles.buttonText}>{t.textColor}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.fontSizeButton]}
            onPress={changeFontSize}>
            <Text style={styles.buttonText}>{t.fontSize}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.fontTypeButton]}
            onPress={changeFontType}>
            <Text style={styles.buttonText}>{t.fontType}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.regenerateButton]}
            onPress={regenerate}>
            <Text style={styles.buttonText}>{t.regenerate}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.shareButton]}
            onPress={shareCard}
            disabled={sharing}>
            {sharing ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.buttonText}>{t.share}</Text>
            )}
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
  card: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
  },
  photoFrame: {
    padding: 10,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 10,
  },
  imageWrapper: {
    width: 300,
    height: 300,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#6c5ce7',
    backgroundColor: '#e5e0ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  captionOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: 'transparent',
  },
  caption: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  buttonGrid: {
    marginTop: 28,
    width: '100%',
    maxWidth: 420,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  button: {
    flexBasis: '48%',
    flexGrow: 1,
    backgroundColor: '#6c5ce7',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  colorButton: {
    backgroundColor: '#e17055',
  },
  fontSizeButton: {
    backgroundColor: '#0984e3',
  },
  fontTypeButton: {
    backgroundColor: '#636e72',
  },
  regenerateButton: {
    backgroundColor: '#2d2d2d',
  },
  shareButton: {
    backgroundColor: '#00b894',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;
