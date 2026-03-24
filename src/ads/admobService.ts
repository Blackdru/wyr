import {
  InterstitialAd,
  RewardedAd,
  AdEventType,
  RewardedAdEventType,
} from 'react-native-google-mobile-ads';

const BANNER_ID = 'ca-app-pub-3990640624622013/1764924339';
const INTERSTITIAL_ID = 'ca-app-pub-3990640624622013/4917701283';

const INITIAL_INTERVAL = 4;
const ENGAGED_INTERVAL = 3;
const ENGAGED_THRESHOLD = 10;
const MIN_QUESTIONS_BEFORE_AD = 3;

class AdMobService {
  private interstitial: InterstitialAd;
  private rewarded: RewardedAd;
  private interstitialReady = false;
  private rewardedReady = false;
  private cleanups: (() => void)[] = [];

  constructor() {
    this.interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_ID);
    this.rewarded = RewardedAd.createForAdRequest(INTERSTITIAL_ID);
  }

  init() {
    const u1 = this.interstitial.addAdEventListener(AdEventType.LOADED, () => {
      this.interstitialReady = true;
    });
    const u2 = this.interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      this.interstitialReady = false;
      this.interstitial.load();
    });
    const u3 = this.interstitial.addAdEventListener(AdEventType.ERROR, () => {
      this.interstitialReady = false;
      setTimeout(() => this.interstitial.load(), 5000);
    });

    const u4 = this.rewarded.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        this.rewardedReady = true;
      },
    );
    const u5 = this.rewarded.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      () => {},
    );
    const u6 = this.rewarded.addAdEventListener(AdEventType.CLOSED, () => {
      this.rewardedReady = false;
      this.rewarded.load();
    });
    const u7 = this.rewarded.addAdEventListener(AdEventType.ERROR, () => {
      this.rewardedReady = false;
      setTimeout(() => this.rewarded.load(), 5000);
    });

    this.cleanups = [u1, u2, u3, u4, u5, u6, u7];
    this.interstitial.load();
    this.rewarded.load();
  }

  destroy() {
    this.cleanups.forEach(fn => fn());
    this.cleanups = [];
  }

  shouldShowInterstitial(questionCount: number): boolean {
    if (questionCount < MIN_QUESTIONS_BEFORE_AD) {
      return false;
    }
    const interval =
      questionCount >= ENGAGED_THRESHOLD ? ENGAGED_INTERVAL : INITIAL_INTERVAL;
    return questionCount % interval === 0;
  }

  showInterstitial(questionCount: number): boolean {
    if (!this.shouldShowInterstitial(questionCount)) {
      return false;
    }
    if (this.interstitialReady) {
      this.interstitial.show();
      return true;
    }
    return false;
  }

  showRewarded(): boolean {
    if (this.rewardedReady) {
      this.rewarded.show();
      return true;
    }
    return false;
  }
}

const admobService = new AdMobService();
export default admobService;
