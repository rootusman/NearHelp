import React from 'react';
import {FlatList, Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {addDays, daysBetween, formatShortDate, toISODate} from '../utils/dates';
import {COLORS} from '../constants/colors';

const DAYS_SHOWN = 28;

type Props = {
  visible: boolean;
  today: Date;
  selected: Date | null;
  onSelect: (date: Date) => void;
  onClose: () => void;
};

const DatePickerModal = ({visible, today, selected, onSelect, onClose}: Props) => {
  const dates = Array.from({length: DAYS_SHOWN}, (_, i) =>
    addDays(today, i + 2),
  );
  const selectedKey = selected ? toISODate(selected) : null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title}>Pick a date</Text>
          <FlatList
            data={dates}
            keyExtractor={item => toISODate(item)}
            renderItem={({item}) => {
              const isSelected = toISODate(item) === selectedKey;
              return (
                <Pressable
                  onPress={() => onSelect(item)}
                  style={[styles.row, isSelected && styles.rowSelected]}>
                  <View style={styles.rowText}>
                    <Text style={styles.date}>{formatShortDate(item)}</Text>
                    <Text style={styles.relative}>
                      {`in ${daysBetween(today, item)} days`}
                    </Text>
                  </View>
                  {isSelected ? (
                    <Icon name="check" size={20} color={COLORS.primary} />
                  ) : null}
                </Pressable>
              );
            }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
  title: {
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
  rowText: {
    flex: 1,
  },
  date: {
    fontSize: 17,
    color: COLORS.dark,
  },
  relative: {
    marginTop: 2,
    fontSize: 14,
    color: COLORS.muted,
  },
});

export default DatePickerModal;