import { ExpoMixpanelAnalytics } from "./ExpoMixpanelAnalytics";
import Constants from "expo-constants";
import { Mixpanel } from "mixpanel-react-native";
import { useSegment } from "hooks/useSegment";
import config from "./config";

const trackAutomaticEvents = true;
const mixpanleId =
  Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
    "https://api.dbe.la/graphql" ||
  Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
    ? "61c4e6acaeb0533c3ce0ae2413e99d6f"
    : "0e580d73c59e60a34506725ffb87c93c";
const analyticsDefine = new Mixpanel(mixpanleId, trackAutomaticEvents);
analyticsDefine.init();
export const analytics = analyticsDefine;
// mixpanel.init();

class AnalyticsService {
  segment: any;

  constructor() {
    const { Segment } = useSegment();
    this.segment = Segment;
  }

  track = ({
    event,
    eventProperties,
    userProperties,
    userId,
  }: {
    event: string;
    eventProperties?: any;
    userProperties?: any;
    userId?: string;
  }) => {
    analytics.track(event, eventProperties);
    const segmentPayload = {
      name: event,
      data: eventProperties,
    };
    
    if (userId) {
      this.segment?.cio?.track(userId, segmentPayload);
    } else {
      this.segment?.cio?.trackAnonymous(segmentPayload);
    }

    if (userProperties) {
      analytics?.getPeople()?.set(userProperties);
      if (userId) {
        this.segment?.cio?.identify(userId, userProperties);
      }
    }
  };
  identify = (userId: string, properties?: any) => {
    this.segment?.cio?.identify(userId, properties);
    analytics.getPeople().set(properties);
  };
}

export const analyticsService = new AnalyticsService();
