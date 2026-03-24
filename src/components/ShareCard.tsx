import React, {forwardRef} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors, fonts, radii, spacing, weight} from '../utils/theme';

interface Props {
  optionA: string;
  optionB: string;
  category: string;
}

const ShareCard = forwardRef<View, Props>(
  ({optionA, optionB, category}, ref) => {
    return (
      <View ref={ref} style={styles.card} collapsable={false}>
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.topBar}
        />

        <View style={styles.header}>
          <Text style={styles.logo}>I'd Rather</Text>
          <View style={styles.catBadge}>
            <Text style={styles.catText}>{category.toUpperCase()}</Text>
          </View>
        </View>

        <Text style={styles.question}>Would you rather...</Text>

        {/* Option A */}
        <View style={styles.option}>
          <View
            style={[styles.tagDot, {backgroundColor: colors.optionA}]}>
            <Text style={styles.tagLetter}>A</Text>
          </View>
          <Text style={styles.optionLabel} numberOfLines={2}>
            {optionA}
          </Text>
        </View>

        {/* Divider */}
        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.orLine} />
        </View>

        {/* Option B */}
        <View style={styles.option}>
          <View
            style={[styles.tagDot, {backgroundColor: colors.optionB}]}>
            <Text style={styles.tagLetter}>B</Text>
          </View>
          <Text style={styles.optionLabel} numberOfLines={2}>
            {optionB}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            What would <Text style={styles.footerBold}>you</Text> choose?
          </Text>
        </View>

        {/* Watermark */}
        <View style={styles.watermark}>
          <View style={styles.watermarkDot} />
          <Text style={styles.watermarkText}>I'd Rather</Text>
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    width: 380,
    backgroundColor: colors.bg,
    borderRadius: radii.xxl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorderActive,
  },
  topBar: {
    height: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  logo: {
    color: colors.text,
    fontSize: fonts.lg,
    fontWeight: weight.heavy,
    letterSpacing: -0.3,
  },
  catBadge: {
    backgroundColor: colors.gradientDim,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  catText: {
    color: colors.gradientStart,
    fontSize: 9,
    fontWeight: weight.bold,
    letterSpacing: 1,
  },
  question: {
    color: colors.text,
    fontSize: fonts.xl,
    fontWeight: weight.bold,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    letterSpacing: -0.2,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
  },
  tagDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagLetter: {
    color: '#fff',
    fontSize: 13,
    fontWeight: weight.bold,
  },
  optionLabel: {
    flex: 1,
    color: colors.text,
    fontSize: fonts.md,
    fontWeight: weight.semibold,
    lineHeight: 21,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    marginVertical: spacing.sm,
    gap: spacing.sm + 2,
  },
  orLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.cardBorderActive,
  },
  orText: {
    color: colors.textMuted,
    fontSize: fonts.xs,
    fontWeight: weight.bold,
    letterSpacing: 2,
  },
  footer: {
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: fonts.sm,
    fontWeight: weight.medium,
  },
  footerBold: {
    color: colors.textSecondary,
    fontWeight: weight.bold,
    fontStyle: 'italic',
  },
  watermark: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 2,
    paddingBottom: spacing.md + 4,
  },
  watermarkDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gradientStart,
    opacity: 0.4,
  },
  watermarkText: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: weight.semibold,
    letterSpacing: 1.5,
    opacity: 0.5,
  },
});

export default ShareCard;
