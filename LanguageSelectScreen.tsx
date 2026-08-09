/**
 * First screen shown on launch — lets the user pick English or Hindi
 * via a dropdown before entering the rest of the app.
 *
 * @format
 */

import { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { type Language, translations, useLanguage } from './LanguageContext';

const OPTIONS: Language[] = ['en', 'hi'];

function LanguageSelectScreen() {
  const { t, setLanguage } = useLanguage();
  const [selected, setSelected] = useState<Language>('en');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const optionLabel = (lang: Language) =>
    lang === 'en' ? translations.en.languageEnglish : translations.hi.languageHindi;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>{t.languageTitle}</Text>
        <Text style={styles.prompt}>{t.languagePrompt}</Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setDropdownOpen(true)}>
          <Text style={styles.dropdownText}>{optionLabel(selected)}</Text>
          <Text style={styles.dropdownArrow}>▾</Text>
        </TouchableOpacity>

        <Modal
          visible={dropdownOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setDropdownOpen(false)}>
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setDropdownOpen(false)}>
            <View style={styles.optionsList}>
              {OPTIONS.map(lang => (
                <TouchableOpacity
                  key={lang}
                  style={[
                    styles.option,
                    selected === lang && styles.optionSelected,
                  ]}
                  onPress={() => {
                    setSelected(lang);
                    setDropdownOpen(false);
                  }}>
                  <Text
                    style={[
                      styles.optionText,
                      selected === lang && styles.optionTextSelected,
                    ]}>
                    {optionLabel(lang)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Pressable>
        </Modal>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => setLanguage(selected)}>
          <Text style={styles.continueButtonText}>{t.continue}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ff',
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
  dropdown: {
    marginTop: 28,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d8d0ff',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  dropdownText: {
    fontSize: 16,
    color: '#2d2d2d',
    fontWeight: '600',
  },
  dropdownArrow: {
    fontSize: 16,
    color: '#6c5ce7',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  optionsList: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  option: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  optionSelected: {
    backgroundColor: '#f0ecff',
  },
  optionText: {
    fontSize: 16,
    color: '#2d2d2d',
  },
  optionTextSelected: {
    color: '#6c5ce7',
    fontWeight: '700',
  },
  continueButton: {
    marginTop: 28,
    width: '100%',
    backgroundColor: '#6c5ce7',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default LanguageSelectScreen;
