import Constants from "expo-constants";
import { Mixpanel } from "mixpanel-react-native";
import { useSegment } from "hooks/useSegment";
import Branch from '../utils/Branch';
import Config from 'react-native-config';
import appsFlyer from "react-native-appsflyer";

const trackAutomaticEvents = true;
const mixpanelId = Config.MIXPANEL_API_KEY;
if (!mixpanelId) {
  throw new Error("Missing MIXPANEL_API_KEY");
}
const analyticsDefine = new Mixpanel(mixpanelId, trackAutomaticEvents);
analyticsDefine.init();
export const analytics = analyticsDefine;

class AnalyticsService {
  segment: any;

  constructor() {
    const { Segment } = useSegment();
    this.segment = Segment;
    
    this.init();
  }
  
  init = async () => {
    const distinctId = await analyticsDefine.getDistinctId();
    console.log("distinctId", distinctId);
    console.log("mixpanleId", mixpanelId);
    Branch.setRequestMetadata('$mixpanel_distinct_id', distinctId);
    appsFlyer.setCustomerUserId(distinctId);

    if (Config.APPSFLYER_ENABLED) {
      appsFlyer.startSdk();
    }
  };

  track = ({
    event,
    eventProperties,
    userId,
  }: {
    event: string;
    eventProperties?: any;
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
  };
  setMixpanelUserId = async (userId: string) => {   
    analytics.identify(userId);
    analytics.alias("create_alias", userId); 
  };
  setMixpanelUserProfile = async (userProperties: any) => {   
    analytics.getPeople().set({
      ...userProperties,
      date: new Date().toDateString()
    });
  };
  setCioUserProfile = async (userId: string, userProperties: any) => {    
    this.segment?.cio?.identify(userId, userProperties);
  };
}

export const analyticsService = new AnalyticsService();
