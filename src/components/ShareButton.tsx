import React, {memo, useCallback, useRef} from 'react';
import {Animated, Pressable, StyleSheet, Text, View} from 'react-native';
import {captureRef} from 'react-native-view-shot';
import RNShare from 'react-native-share';
import ShareCard from './ShareCard';
import {colors, fonts, radii, spacing, weight} from '../utils/theme';

interface Props {
  optionA: string;
  optionB: string;
  selected: 'a' | 'b';
  pctA: number;
  pctB: number;
  category: string;
  visible: boolean;
}

function ShareButton({
  optionA,
  optionB,
  selected,
  pctA,
  pctB,
  category,
  visible,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const cardRef = useRef<View>(null);

  const onPressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.94,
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

  const handleShare = useCallback(async () => {
    try {
      const uri = await captureRef(cardRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });

      const picked = selected === 'a' ? optionA : optionB;
      const myPct = selected === 'a' ? pctA : pctB;
      const message =
        `I chose "${picked}" — ${myPct}% agree with me!\n` +
        "Play I'd Rather and see if you agree!";

      await RNShare.open({
        url: `file://${uri}`,
        message,
        type: 'image/png',
        failOnCancel: false,
      });
    } catch (_) {}
  }, [optionA, optionB, selected, pctA, pctB]);

  if (!visible) {
    return null;
  }

  return (
    <>
      <View style={styles.offscreen} pointerEvents="none">
        <ShareCard
          ref={cardRef}
          optionA={optionA}
          optionB={optionB}
          category={category}
        />
      </View>

      <Animated.View style={[styles.wrapper, {transform: [{scale}]}]}>
        <Pressable
          onPress={handleShare}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          style={styles.btn}>
          <Text style={styles.icon}>↗</Text>
          <Text style={styles.text}>Share</Text>
        </Pressable>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  offscreen: {
    position: 'absolute',
    left: -9999,
    top: -9999,
  },
  wrapper: {
    alignSelf: 'center',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.cardBorderActive,
    backgroundColor: colors.card,
  },
  icon: {
    color: colors.textSecondary,
    fontSize: fonts.lg,
    fontWeight: weight.bold,
  },
  text: {
    color: colors.textSecondary,
    fontSize: fonts.sm,
    fontWeight: weight.semibold,
  },
});

export default memo(ShareButton);
