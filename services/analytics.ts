import { ExpoMixpanelAnalytics } from './ExpoMixpanelAnalytics';
import Constants from 'expo-constants';
import { Mixpanel } from 'mixpanel-react-native';

// export const analytics = new ExpoMixpanelAnalytics(
//   Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
//   "https://api.dbe.la/graphql"  || Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
//     ? '61c4e6acaeb0533c3ce0ae2413e99d6f'
//     : '0e580d73c59e60a34506725ffb87c93c'
// );

const trackAutomaticEvents = true;
const mixpanleId = Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
"https://api.dbe.la/graphql"  || Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
  ? '61c4e6acaeb0533c3ce0ae2413e99d6f'
  : '0e580d73c59e60a34506725ffb87c93c';
const analyticsDefine = new Mixpanel(mixpanleId, trackAutomaticEvents);
analyticsDefine.init();
export const analytics = analyticsDefine;
// mixpanel.init();