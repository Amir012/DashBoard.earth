import { Ionicons } from '@expo/vector-icons';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';

export default function useCachedResources() {
  const { Segment } = useSegment();

  const [isLoadingComplete, setLoadingComplete] = React.useState(false);

  // Load any resources or data that we need prior to rendering the app
  React.useEffect(() => {
    async function loadResourcesAndDataAsync() {
      try {
        SplashScreen.preventAutoHideAsync();

        // Load fonts
        analytics.track("Onboarding - Splash Screen");
        Segment?.cio?.trackAnonymous({
          name: "Onboarding - Splash Screen",
        });
        await Font.loadAsync({
          ...Ionicons.font,
          'gilroy-bold': require('../assets/fonts/Gilroy-Bold.otf'),
          'karla-bold': require('../assets/fonts/Karla-Bold.ttf'),
          'karla-regular': require('../assets/fonts/Karla-Regular.ttf'),
          'DelaGothicOne-Regular': require('../assets/fonts/DelaGothicOne-Regular.ttf'),
        });
      } catch (e) {
        // We might want to provide this error information to an error reporting service
        // console.warn(e);
      } finally {
        // analytics.track('splash screen');
        // Segment.track('splash screen');
        setLoadingComplete(true);
        SplashScreen.hideAsync();
      }
    }

    loadResourcesAndDataAsync();
  }, []);

  return isLoadingComplete;
}
