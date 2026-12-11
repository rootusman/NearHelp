import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AreaOption from '../components/AreaOption';
import Icon from '../components/Icon';
import MapPreview from '../components/MapPreview';
import ScreenHeader from '../components/ScreenHeader';
import {AREAS, Area, DEFAULT_QUERY} from '../data/areas';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

type Props = {
    initialAreaId?: string;
  onBack: () => void;
  onSkip?: () => void;
  onConfirm: (area: Area) => void;
};

const AreaSelectScreen = ({onBack, onSkip, onConfirm, initialAreaId}: Props) => {
  const [query, setQuery] = useDraftState('area.query', DEFAULT_QUERY);
  const [searched, setSearched] = useDraftState('area.searched', false);
  const [selectedId, setSelectedId] = useDraftState<string | null>(
    'area.selected',
    initialAreaId ?? AREAS[0].id,
  );
  const [locating, setLocating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const results = useMemo(() => {
    if (!searched) {
      return AREAS;
    }
    const tokens = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
    return AREAS.filter(area => {
      const text = `${area.name} ${area.city}`.toLowerCase();
      return tokens.every(token => text.includes(token));
    });
  }, [query, searched]);

  const selected = AREAS.find(a => a.id === selectedId) ?? null;

  const handleSearch = (text: string) => {
    setQuery(text);
    setSearched(true);
  };

  const handleLocate = () => {
    if (locating) {
      return;
    }
    setLocating(true);
    // TODO: replace with real GPS (see notes). This only simulates it.
    timer.current = setTimeout(() => {
      setSelectedId(AREAS[0].id);
      setQuery(DEFAULT_QUERY);
      setSearched(false);
      setLocating(false);
    }, 900);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Select your area"
        skipColor={COLORS.primary}
        onBack={onBack}
        onSkip={onSkip}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.search}>
          <Icon name="search" size={22} color={COLORS.text} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={handleSearch}
            placeholder="Search your area"
            placeholderTextColor={COLORS.placeholder}
            returnKeyType="search"
            autoCorrect={false}
          />
        </View>

        {/* Use my location */}
        <Pressable
          onPress={handleLocate}
          disabled={locating}
          style={({pressed}) => [styles.locate, pressed && styles.pressed]}>
          {locating ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <Icon name="locate" size={24} color={COLORS.primary} />
          )}
          <Text style={styles.locateText}>
            {locating ? 'Detecting location...' : 'Use my current location'}
          </Text>
        </Pressable>

        {/* Map */}
        <View style={styles.mapWrap}>
          <MapPreview
            label={selected ? selected.pinLabel : null}
            onClear={() => setSelectedId(null)}
          />
        </View>

        {/* List */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>NEARBY NEIGHBORHOOD OPTIONS</Text>
          <Text style={styles.listCount}>{results.length} detected</Text>
        </View>

        <View style={styles.list}>
          {results.length === 0 ? (
            <Text style={styles.empty}>No areas match your search.</Text>
          ) : (
            results.map((area, i) => (
              <AreaOption
                key={area.id}
                area={area}
                selected={area.id === selectedId}
                last={i === results.length - 1}
                onPress={() => setSelectedId(area.id)}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={() => selected && onConfirm(selected)}
          disabled={!selected}
          style={({pressed}) => [
            styles.button,
            !selected && styles.buttonDisabled,
            pressed && styles.pressed,
          ]}>
          <Text style={styles.buttonText}>Confirm area</Text>
          <Icon name="arrowRight" size={20} color={COLORS.white} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  search: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 17,
    color: COLORS.dark,
  },
  locate: {
    marginTop: 12,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  locateText: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.primary,
  },
  mapWrap: {
    marginTop: 16,
  },
  listHeader: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listTitle: {
    fontSize: 14,
    letterSpacing: 1,
    color: COLORS.text,
  },
  listCount: {
    fontSize: 15,
    color: COLORS.primary,
  },
  list: {
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  empty: {
    padding: 20,
    textAlign: 'center',
    fontSize: 15,
    color: COLORS.muted,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
  },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default AreaSelectScreen;