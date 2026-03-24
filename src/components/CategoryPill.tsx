import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors, fonts, spacing, weight, radii} from '../utils/theme';

interface CategoryPillProps {
  category: string;
  isSelected: boolean;
  onPress: () => void;
}

export default function CategoryPill({
  category,
  isSelected,
  onPress,
}: CategoryPillProps) {
  if (isSelected) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.pill}>
          <Text style={styles.textSelected}>{category.toUpperCase()}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={styles.pillInactive}>
      <Text style={styles.textInactive}>{category.toUpperCase()}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: spacing.md + 4,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.pill,
    marginRight: spacing.sm,
  },
  pillInactive: {
    paddingHorizontal: spacing.md + 4,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.pill,
    marginRight: spacing.sm,
    backgroundColor: colors.cardBorder,
  },
  textSelected: {
    color: '#fff',
    fontSize: fonts.xs + 1,
    fontWeight: weight.bold,
    letterSpacing: 1.2,
  },
  textInactive: {
    color: colors.textMuted,
    fontSize: fonts.xs + 1,
    fontWeight: weight.bold,
    letterSpacing: 1.2,
  },
});
