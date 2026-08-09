/**
 * Reusable labelled dropdown — tap to open a modal list of options.
 *
 * @format
 */

import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export interface DropdownOption {
  key: string;
  label: string;
}

interface DropdownProps {
  label: string;
  options: DropdownOption[];
  selectedKey: string;
  onSelect: (key: string) => void;
}

function Dropdown({ label, options, selectedKey, onSelect }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const selectedLabel =
    options.find(option => option.key === selectedKey)?.label ?? '';

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity style={styles.field} onPress={() => setOpen(true)}>
        <Text style={styles.fieldText}>{selectedLabel}</Text>
        <Text style={styles.arrow}>▾</Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.optionsList}>
            <ScrollView bounces={false}>
              {options.map(option => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.option,
                    option.key === selectedKey && styles.optionSelected,
                  ]}
                  onPress={() => {
                    onSelect(option.key);
                    setOpen(false);
                  }}>
                  <Text
                    style={[
                      styles.optionText,
                      option.key === selectedKey && styles.optionTextSelected,
                    ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b6b6b',
    marginBottom: 8,
  },
  field: {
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
  fieldText: {
    fontSize: 16,
    color: '#2d2d2d',
    fontWeight: '600',
  },
  arrow: {
    fontSize: 16,
    color: '#6c5ce7',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  optionsList: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '70%',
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
});

export default Dropdown;
