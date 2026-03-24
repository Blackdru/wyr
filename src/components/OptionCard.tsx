import React, {memo, useCallback, useRef} from 'react';
import {Animated, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, fonts, radii, spacing, weight} from '../utils/theme';
import ResultBar from './ResultBar';

interface Props {
  label: string;
  tag: string;
  accentColor: string;
  dimColor: string;
  glowColor: string;
  percentage: number;
  isSelected: boolean;
  isOtherSelected: boolean;
  showResult: boolean;
  disabled: boolean;
  onPress: () => void;
}

function OptionCard({
  label,
  tag,
  accentColor,
  dimColor,
  glowColor,
  percentage,
  isSelected,
  isOtherSelected,
  showResult,
  disabled,
  onPress,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = useCallback(() => {
    if (disabled) {
      return;
    }
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 50,
      bounciness: 6,
    }).start();
  }, [disabled, scale]);

  const onPressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 6,
    }).start();
  }, [scale]);

  const cardBg = isSelected ? dimColor : colors.card;
  const border = isSelected
    ? accentColor
    : isOtherSelected
    ? colors.cardBorder
    : colors.cardBorder;

  return (
    <Animated.View style={{transform: [{scale}]}}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled}
        style={[
          styles.card,
          {backgroundColor: cardBg, borderColor: border},
          isSelected && {
            shadowColor: glowColor,
            shadowOpacity: 0.45,
            shadowRadius: 18,
            shadowOffset: {width: 0, height: 6},
            elevation: 10,
          },
        ]}>
        <View style={styles.top}>
          <View
            style={[
              styles.tagPill,
              {
                backgroundColor: isSelected
                  ? accentColor
                  : colors.cardHover,
              },
            ]}>
            <Text
              style={[
                styles.tagText,
                isSelected && {color: colors.textInverse},
              ]}>
              {tag}
            </Text>
          </View>
          {isSelected && showResult && (
            <View style={styles.check}>
              <Text style={styles.checkText}>✓</Text>
            </View>
          )}
        </View>

        <Text
          style={[
            styles.label,
            isOtherSelected && !isSelected && styles.dimmedLabel,
          ]}
          numberOfLines={3}>
          {label}
        </Text>

        <ResultBar
          percentage={percentage}
          color={accentColor}
          highlighted={isSelected}
          visible={showResult}
        />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 80,
    borderWidth: 1.5,
    borderRadius: radii.lg,
    padding: spacing.md,
    paddingVertical: spacing.sm + 4,
    marginBottom: spacing.sm,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs + 2,
  },
  tagPill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  tagText: {
    fontSize: fonts.xs - 1,
    fontWeight: weight.bold,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: weight.bold,
  },
  label: {
    color: colors.text,
    fontSize: fonts.md,
    fontWeight: weight.semibold,
    lineHeight: 20,
  },
  dimmedLabel: {
    opacity: 0.35,
  },
});

export default memo(OptionCard);
