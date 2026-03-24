import React, {memo, useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, Text, View} from 'react-native';
import {colors, fonts, radii, spacing, weight} from '../utils/theme';

interface Props {
  percentage: number;
  color: string;
  highlighted: boolean;
  visible: boolean;
}

function ResultBar({percentage, color, highlighted, visible}: Props) {
  const width = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(width, {
          toValue: percentage,
          duration: 750,
          delay: 80,
          easing: Easing.out(Easing.back(1.1)),
          useNativeDriver: false,
        }),
      ]).start();
    } else {
      width.setValue(0);
      opacity.setValue(0);
    }
  }, [visible, percentage, width, opacity]);

  const barWidth = width.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View style={[styles.wrap, {opacity}]}>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: barWidth,
              backgroundColor: color,
              opacity: highlighted ? 1 : 0.35,
            },
          ]}
        />
      </View>
      <Text style={[styles.pct, highlighted && {color}]}>
        {percentage}%
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm + 2,
    gap: spacing.sm + 2,
  },
  track: {
    flex: 1,
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.barTrack,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radii.pill,
  },
  pct: {
    width: 42,
    textAlign: 'right',
    fontSize: fonts.sm,
    fontWeight: weight.bold,
    color: colors.textSecondary,
  },
});

export default memo(ResultBar);
