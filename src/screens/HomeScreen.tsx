import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BannerAd, BannerAdSize} from 'react-native-google-mobile-ads';
import LinearGradient from 'react-native-linear-gradient';
import OptionCard from '../components/OptionCard';
import GradientButton from '../components/GradientButton';
import ShareButton from '../components/ShareButton';
import CategoryPill from '../components/CategoryPill';
import useQuestionFlow, {Choice} from '../hooks/useQuestionFlow';
import {calcPercentages, getMicroCopy} from '../utils/statsCalculator';
import admobService from '../ads/admobService';
import {colors, fonts, spacing, weight, radii} from '../utils/theme';
import {categories} from '../data/questions/index';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {current, index, total, selected, questionCount, choose, next, setCategory} =
    useQuestionFlow();
  const [showResult, setShowResult] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Random');
  const [questionKey, setQuestionKey] = useState(0);
  const [isLoadingCategory, setIsLoadingCategory] = useState(false);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const microFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    admobService.init();
    return () => admobService.destroy();
  }, []);

  const pct = calcPercentages(
    current.seed.a,
    current.seed.b,
    current.votes.a,
    current.votes.b,
  );

  useEffect(() => {
    if (selected) {
      const t = setTimeout(() => {
        setShowResult(true);
        Animated.timing(microFade, {
          toValue: 1,
          duration: 300,
          delay: 500,
          useNativeDriver: true,
        }).start();
      }, 400);
      return () => clearTimeout(t);
    }
    setShowResult(false);
    microFade.setValue(0);
  }, [selected, microFade]);

  // Reset showResult when question changes (index changes)
  useEffect(() => {
    setShowResult(false);
    microFade.setValue(0);
  }, [index, microFade]);

  const handleSelect = useCallback(
    (choice: Choice) => choose(choice),
    [choose],
  );

  const handleCategorySelect = useCallback(
    (category: string) => {
      // Show loading
      setIsLoadingCategory(true);
      setShowResult(false);
      microFade.setValue(0);
      
      // Update category immediately
      setSelectedCategory(category);
      setCategory(category);
      
      // Wait for 800ms to ensure deck is updated, then hide loading
      setTimeout(() => {
        setQuestionKey(prev => prev + 1);
        setIsLoadingCategory(false);
      }, 800);
    },
    [setCategory, microFade],
  );

  const handleNext = useCallback(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -24,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.in(Easing.cubic),
      }),
    ]).start(() => {
      next();
      admobService.showInterstitial(questionCount + 1);
      slideAnim.setValue(24);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
      ]).start();
    });
  }, [next, questionCount, fadeAnim, slideAnim]);

  const micro = selected ? getMicroCopy(selected, pct) : '';

  return (
    <View style={[styles.root, {paddingTop: insets.top + spacing.sm}]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.headerLogo}
          resizeMode="contain"
        />
        <View style={styles.headerText}>
          <Text style={styles.logo}>WYR</Text>
          <Text style={styles.subtitle}>Would You Rather</Text>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <Text style={styles.categoryTitle}>Pick a category!</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}>
          {categories.map(category => (
            <CategoryPill
              key={category}
              category={category}
              isSelected={selectedCategory === category}
              onPress={() => handleCategorySelect(category)}
            />
          ))}
        </ScrollView>
      </View>

      <Animated.View
        style={[
          styles.body,
          {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
        ]}>
        {isLoadingCategory ? (
          <View style={styles.loadingCard}>
            <Text style={styles.loadingText}>Loading {selectedCategory}...</Text>
          </View>
        ) : (
          <View key={`${questionKey}-${current.id}`} style={styles.card}>
        {/* Category */}
        <View style={styles.categoryRow}>
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientEnd]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {current.category.toUpperCase()}
            </Text>
          </LinearGradient>
        </View>

        {/* Question */}
        <Text style={styles.question}>{current.question}</Text>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>CHOOSE ONE</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Option A */}
        <OptionCard
          label={current.a}
          tag="A"
          accentColor={colors.optionA}
          dimColor={colors.optionADim}
          glowColor={colors.optionAGlow}
          percentage={pct.a}
          isSelected={selected === 'a'}
          isOtherSelected={selected === 'b'}
          showResult={showResult}
          disabled={selected !== null}
          onPress={() => handleSelect('a')}
        />

        {/* Option B */}
        <OptionCard
          label={current.b}
          tag="B"
          accentColor={colors.optionB}
          dimColor={colors.optionBDim}
          glowColor={colors.optionBGlow}
          percentage={pct.b}
          isSelected={selected === 'b'}
          isOtherSelected={selected === 'a'}
          showResult={showResult}
          disabled={selected !== null}
          onPress={() => handleSelect('b')}
        />

        {/* Micro copy + share */}
        <Animated.View style={[styles.microRow, {opacity: microFade}]}>
          <Text style={styles.microText}>{micro}</Text>
          <ShareButton
            optionA={current.a}
            optionB={current.b}
            selected={selected || 'a'}
            pctA={pct.a}
            pctB={pct.b}
            category={current.category}
            visible={showResult}
          />
        </Animated.View>

        {/* Next button */}
        <GradientButton
          title="Next Question"
          onPress={handleNext}
          visible={showResult}
        />
        </View>
        )}
      </Animated.View>

      {/* Banner ad */}
      <View
        style={[
          styles.adContainer,
          {paddingBottom: insets.bottom || spacing.xs},
        ]}>
        <BannerAd
          unitId="ca-app-pub-3990640624622013/1764924339"
          size={BannerAdSize.BANNER}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm + 4,
    gap: spacing.sm,
  },
  headerLogo: {
    width: 44,
    height: 44,
  },
  headerText: {
    justifyContent: 'center',
  },
  logo: {
    color: colors.text,
    fontSize: fonts.xl,
    fontWeight: weight.heavy,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: fonts.sm,
    fontWeight: weight.medium,
    letterSpacing: 0.5,
    marginTop: 2,
  },

  categoriesContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  categoryTitle: {
    color: colors.text,
    fontSize: fonts.lg,
    fontWeight: weight.bold,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  categoriesScroll: {
    paddingVertical: spacing.xs,
  },

  body: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
  },
  loadingCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.text,
    fontSize: fonts.md,
    fontWeight: weight.bold,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
    padding: spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  categoryText: {
    color: '#fff',
    fontSize: fonts.xs - 1,
    fontWeight: weight.bold,
    letterSpacing: 1.2,
  },
  question: {
    color: colors.text,
    fontSize: fonts.lg,
    fontWeight: weight.bold,
    lineHeight: 24,
    marginBottom: spacing.sm,
    letterSpacing: -0.2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.cardBorderActive,
  },
  dividerText: {
    color: colors.textMuted,
    fontSize: fonts.xs - 1,
    fontWeight: weight.bold,
    letterSpacing: 1.5,
  },
  microRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs - 2,
    marginTop: spacing.xs,
  },
  microText: {
    color: colors.textSecondary,
    fontSize: fonts.xs + 1,
    fontWeight: weight.medium,
    fontStyle: 'italic',
  },
  adContainer: {
    alignItems: 'center',
    backgroundColor: colors.bg,
  },
});
