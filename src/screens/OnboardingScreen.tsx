import React, {useCallback, useRef, useState} from 'react';
import {
  Animated,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Icon from '../components/Icon';
import OnboardingSlide from '../components/OnboardingSlide';
import Pagination from '../components/Pagination';
import {ONBOARDING_DATA, OnboardingItem} from '../data/onboardingData';
import {COLORS} from '../constants/colors';

type Props = {
  onFinish: () => void;
};

const OnboardingScreen = ({onFinish}: Props) => {
  const {width} = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList<OnboardingItem>>(null);
  const [index, setIndex] = useState(0);

  const isLast = index === ONBOARDING_DATA.length - 1;

  const handleMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
    },
    [width],
  );

  const handleNext = useCallback(() => {
    if (isLast) {
      onFinish();
      return;
    }
    const next = index + 1;
    listRef.current?.scrollToOffset({offset: next * width, animated: true});
    setIndex(next);
  }, [index, isLast, onFinish, width]);

  return (
    <View style={styles.container}>
     <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Text style={styles.brand}>NearHelp</Text>
          <View style={styles.brandDot} />
        </View>
        <Pressable
          onPress={onFinish}
          disabled={isLast}
          hitSlop={12}
          style={{opacity: isLast ? 0 : 1}}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      {/* Slides */}
      <FlatList
        ref={listRef}
        data={ONBOARDING_DATA}
        keyExtractor={item => item.id}
        renderItem={({item}) => <OnboardingSlide item={item} width={width} />}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {x: scrollX}}}],
          {useNativeDriver: false},
        )}
        onMomentumScrollEnd={handleMomentumEnd}
        getItemLayout={(_, i) => ({length: width, offset: width * i, index: i})}
        style={styles.list}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Pagination
          count={ONBOARDING_DATA.length}
          width={width}
          scrollX={scrollX}
        />
        <Pressable
          onPress={handleNext}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>{isLast ? 'Get Started' : 'Next'}</Text>
          <Icon name="arrowRight" color={COLORS.white} size={20} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: StatusBar.currentHeight ?? 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.brand,
    letterSpacing: -0.4,
  },
  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.teal,
    marginLeft: 5,
    marginTop: 4,
  },
  skip: {
    fontSize: 16,
    color: COLORS.text,
  },
  list: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 28,
  },
  button: {
    marginTop: 24,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default OnboardingScreen;
