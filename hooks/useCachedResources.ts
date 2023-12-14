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
        await Font.loadAsync({
          ...Ionicons.font,
          'gilroy-bold': require('../assets/fonts/Gilroy-Bold.otf'),
          'gilroy-light': require('../assets/fonts/Gilroy-Light.otf'),
          'gilroy-semibold': require('../assets/fonts/Gilroy-Semibold.ttf'),
          'gilroy-medium': require('../assets/fonts/Gilroy-Medium.ttf'),
          'gilroy-extrabold': require('../assets/fonts/Gilroy-Extrabold.ttf'),
          'Gilroy-Heavy': require('../assets/fonts/Gilroy-Heavy.ttf'),
          'karla-bold': require('../assets/fonts/Karla-Bold.ttf'),
          'karla-regular': require('../assets/fonts/Karla-Regular.ttf'),
          'Lato-Medium': require('../assets/fonts/Lato-Medium.ttf'),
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
