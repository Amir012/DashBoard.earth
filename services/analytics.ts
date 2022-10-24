import { ExpoMixpanelAnalytics } from './ExpoMixpanelAnalytics';
import Constants from 'expo-constants';

export const analytics = new ExpoMixpanelAnalytics(
  Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
  "https://api.dbe.la/graphql"  || Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
    ? '61c4e6acaeb0533c3ce0ae2413e99d6f'
    : '0e580d73c59e60a34506725ffb87c93c'
);
