import React, {useState} from 'react';
import {FlatList, Modal, Pressable, StyleSheet, Text} from 'react-native';
import Icon from './Icon';
import {COUNTRIES, Country} from '../data/countries';
import {COLORS} from '../constants/colors';

type Props = {
  value: Country;
  onChange: (country: Country) => void;
};

const CountryPicker = ({value, onChange}: Props) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (country: Country) => {
    onChange(country);
    setOpen(false);
  };

  return (
    <>
      <Pressable
        style={styles.selector}
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel="Select country code">
        <Text style={styles.flag}>{value.flag}</Text>
        <Text style={styles.dial}>{value.dial}</Text>
        <Icon name="chevronDown" size={16} color={COLORS.muted} />
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <Text style={styles.sheetTitle}>Select country</Text>
            <FlatList
              data={COUNTRIES}
              keyExtractor={item => item.code}
              renderItem={({item}) => {
                const selected = item.code === value.code;
                return (
                  <Pressable
                    style={[styles.row, selected && styles.rowSelected]}
                    onPress={() => handleSelect(item)}>
                    <Text style={styles.rowFlag}>{item.flag}</Text>
                    <Text style={styles.rowName}>{item.name}</Text>
                    <Text style={styles.rowDial}>{item.dial}</Text>
                  </Pressable>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  selector: {
    width: 88,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
  flag: {
    fontSize: 18,
  },
  dial: {
    fontSize: 16,
    color: COLORS.dark,
  },
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '60%',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.dark,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  rowSelected: {
    backgroundColor: COLORS.iconBlueBg,
  },
  rowFlag: {
    fontSize: 22,
    marginRight: 14,
  },
  rowName: {
    flex: 1,
    fontSize: 16,
    color: COLORS.dark,
  },
  rowDial: {
    fontSize: 16,
    color: COLORS.muted,
  },
});

export default CountryPicker;