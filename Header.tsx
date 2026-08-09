/**
 * App header — logo mark on the left, hamburger menu (Profile / Settings)
 * on the right.
 *
 * @format
 */

import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLanguage } from './LanguageContext';

const APP_NAME = 'PixMuse';

function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (label: string) => {
    setMenuOpen(false);
    Alert.alert(label);
  };

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.logoMark}>
          <Text style={styles.logoEmoji}>📸</Text>
        </View>
        <Text style={styles.brandName}>{APP_NAME}</Text>
      </View>

      <TouchableOpacity
        style={styles.hamburger}
        onPress={() => setMenuOpen(true)}
        accessibilityRole="button"
        accessibilityLabel="Open menu">
        <View style={styles.hamburgerBar} />
        <View style={styles.hamburgerBar} />
        <View style={styles.hamburgerBar} />
      </TouchableOpacity>

      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setMenuOpen(false)}>
          <View style={styles.menu}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleSelect(t.profile)}>
              <Text style={styles.menuIcon}>👤</Text>
              <Text style={styles.menuText}>{t.profile}</Text>
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleSelect(t.settings)}>
              <Text style={styles.menuIcon}>⚙️</Text>
              <Text style={styles.menuText}>{t.settings}</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#efe9ff',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoMark: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#6c5ce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 15,
  },
  brandName: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '700',
    color: '#2d2d2d',
  },
  hamburger: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  hamburgerBar: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#2d2d2d',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    alignItems: 'flex-end',
  },
  menu: {
    marginTop: 52,
    marginRight: 16,
    width: 180,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  menuText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2d2d2d',
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 12,
  },
});

export default Header;
