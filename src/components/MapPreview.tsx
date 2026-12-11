import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Svg, {Circle, G, Path, Rect} from 'react-native-svg';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const MAP_HEIGHT = 205;
const MIN_ZOOM = 0.8;
const MAX_ZOOM = 1.6;
const STEP = 0.2;

const GRID_X = [40, 80, 120, 160, 200, 240, 280];
const GRID_Y = [40, 80, 120, 160];

type Props = {
  label: string | null; // null = nothing selected
  onClear: () => void;
};

const MapPreview = ({label, onClear}: Props) => {
  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom(z => Math.min(MAX_ZOOM, +(z + STEP).toFixed(1)));
  const zoomOut = () => setZoom(z => Math.max(MIN_ZOOM, +(z - STEP).toFixed(1)));

  return (
    <View style={styles.map}>
      <View style={[StyleSheet.absoluteFill, {transform: [{scale: zoom}]}]}>
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 330 205"
          preserveAspectRatio="xMidYMid slice">
          <Rect x="0" y="0" width="330" height="205" fill={COLORS.mapBg} />

          {GRID_X.map(x => (
            <Path key={`x${x}`} d={`M${x} 0V205`} stroke={COLORS.mapGrid} strokeWidth={1} />
          ))}
          {GRID_Y.map(y => (
            <Path key={`y${y}`} d={`M0 ${y}H330`} stroke={COLORS.mapGrid} strokeWidth={1} />
          ))}

          {/* roads */}
          <Path d="M88 0 L138 205" stroke="#FFFFFF" strokeWidth={16} />
          <Path d="M288 0 L235 205" stroke="#FFFFFF" strokeWidth={16} />
          <Path d="M0 62 Q165 50 330 38" stroke="#FFFFFF" strokeWidth={16} fill="none" />
          <Path
            d="M0 62 Q165 50 330 38"
            stroke="#D5DAE4"
            strokeWidth={1.5}
            strokeDasharray="5 5"
            fill="none"
          />
          <Path d="M262 150 L330 172" stroke="#FFFFFF" strokeWidth={14} />

          {/* park */}
          <Rect
            x="204"
            y="101"
            width="64"
            height="47"
            rx="6"
            fill={COLORS.mapPark}
            stroke={COLORS.mapParkBorder}
            strokeWidth={1}
          />
          <Circle cx="236" cy="125" r="3" fill={COLORS.mapParkDot} />

          {/* selected area */}
          {label ? (
            <>
              <Circle cx="165" cy="103" r="59" fill={COLORS.primary} />
              <Circle
                cx="165"
                cy="84"
                r="21"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={3}
              />
              <G
                transform="translate(153 72)"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round">
                <Path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <Circle cx="12" cy="10" r="3" />
              </G>
            </>
          ) : null}
        </Svg>
      </View>

      {/* label bubble */}
      {label ? (
        <View style={styles.bubbleWrap} pointerEvents="box-none">
          <View style={styles.bubble}>
            <View style={styles.bubbleDot} />
            <Text style={styles.bubbleText} numberOfLines={1}>
              {label}
            </Text>
            <Pressable
              onPress={onClear}
              hitSlop={10}
              accessibilityLabel="Clear selected area">
              <Icon name="close" size={16} color={COLORS.dark} />
            </Pressable>
          </View>
        </View>
      ) : null}

      {/* zoom */}
      <View style={styles.zoomBox}>
        <Pressable
          onPress={zoomIn}
          style={styles.zoomBtn}
          accessibilityLabel="Zoom in">
          <Icon name="plus" size={18} color={COLORS.dark} />
        </Pressable>
        <View style={styles.zoomDivider} />
        <Pressable
          onPress={zoomOut}
          style={styles.zoomBtn}
          accessibilityLabel="Zoom out">
          <Icon name="minus" size={18} color={COLORS.dark} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    height: MAP_HEIGHT,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: COLORS.mapBg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  bubbleWrap: {
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    elevation: 3,
    maxWidth: '90%',
  },
  bubbleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  bubbleText: {
    flexShrink: 1,
    fontSize: 14,
    color: COLORS.dark,
  },
  zoomBox: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 32,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    elevation: 3,
    overflow: 'hidden',
  },
  zoomBtn: {
    height: 31,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
});

export default MapPreview;