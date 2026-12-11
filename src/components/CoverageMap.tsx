import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Svg, {Circle, Path, Text as SvgText} from 'react-native-svg';
import Icon from './Icon';
import Pill from './Pill';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {COVERAGE_AREAS} from '../data/providerData';

/** A drawing, not a real map. TODO: replace with a map library. */
const CoverageMap = ({selected}: {selected: string[]}) => {
  const [zoom, setZoom] = useState(1);

  return (
    <View style={styles.wrap}>
      <View style={styles.map}>
        <View style={[StyleSheet.absoluteFill, {transform: [{scale: zoom}]}]}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 330 205"
            preserveAspectRatio="xMidYMid slice">
            <Path d="M100 0L150 205" stroke={COLORS.white} strokeWidth={10} />
            <Path d="M0 90Q165 110 330 80" stroke={COLORS.white} strokeWidth={10} fill="none" />
            {COVERAGE_AREAS.filter(a => selected.includes(a.name)).map(area => (
              <React.Fragment key={area.name}>
                <Circle
                  cx={area.x}
                  cy={area.y}
                  r={34}
                  fill={COLORS.pillTrack}
                  fillOpacity={0.6}
                  stroke={COLORS.primary}
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
                <Circle cx={area.x} cy={area.y} r={4} fill={COLORS.brand} />
                <SvgText
                  x={area.x}
                  y={area.y + 20}
                  fontSize={11}
                  fontWeight="600"
                  textAnchor="middle"
                  fill={COLORS.dark}>
                  {area.name}
                </SvgText>
              </React.Fragment>
            ))}
          </Svg>
        </View>

        <View style={styles.count}>
          <Pill
            label={`${selected.length} area${selected.length === 1 ? '' : 's'} selected`}
            tone="teal"
            icon="checkCircle"
          />
        </View>
        <View style={styles.zoom}>
          <Pressable
            onPress={() => setZoom(z => Math.min(1.6, z + 0.2))}
            accessibilityRole="button"
            accessibilityLabel="Zoom in"
            style={styles.zoomButton}>
            <Icon name="plus" size={18} color={COLORS.dark} />
          </Pressable>
          <Pressable
            onPress={() => setZoom(z => Math.max(0.8, z - 0.2))}
            accessibilityRole="button"
            accessibilityLabel="Zoom out"
            style={styles.zoomButton}>
            <Icon name="minus" size={18} color={COLORS.dark} />
          </Pressable>
        </View>
      </View>
      <View style={[common.between, styles.footer]}>
        <Text style={common.small}>Islamabad Capital Territory</Text>
        <Pressable
          onPress={() => setZoom(1)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Reset view">
          <Text style={common.link}>Reset view</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
  map: {
    height: 230,
    overflow: 'hidden',
    backgroundColor: COLORS.mapGrid,
  },
  count: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  zoom: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: COLORS.white,
    borderRadius: 8,
  },
  zoomButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    padding: 12,
  },
});

export default CoverageMap;
