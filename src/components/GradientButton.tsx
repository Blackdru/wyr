import React, {memo, useCallback, useRef} from 'react';
import {Animated, Pressable, StyleSheet, Text} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors, fonts, radii, spacing, weight} from '../utils/theme';

interface Props {
  title: string;
  onPress: () => void;
  visible: boolean;
}

function GradientButton({title, onPress, visible}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: visible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [visible, fadeIn]);

  const onPressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 50,
      bounciness: 6,
    }).start();
  }, [scale]);

  const onPressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 6,
    }).start();
  }, [scale]);

  return (
    <Animated.View
      style={[styles.wrapper, {opacity: fadeIn, transform: [{scale}]}]}
      pointerEvents={visible ? 'auto' : 'none'}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}>
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradient}>
          <Text style={styles.text}>{title}</Text>
          <Text style={styles.arrow}>→</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: spacing.sm + 2,
    marginBottom: spacing.md,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: radii.pill,
    gap: spacing.sm,
    shadowColor: colors.gradientStart,
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: {width: 0, height: 6},
    elevation: 8,
  },
  text: {
    color: '#fff',
    fontSize: fonts.md,
    fontWeight: weight.bold,
    letterSpacing: 0.3,
  },
  arrow: {
    color: '#fff',
    fontSize: fonts.lg,
    fontWeight: weight.bold,
  },
});

export default memo(GradientButton);
