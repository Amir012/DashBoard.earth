import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { LogBox } from 'react-native';
import { ActionSheetProvider } from '@expo/react-native-action-sheet';
import { Host } from 'react-native-portalize';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ApolloProvider } from '@apollo/client';
import { apiClient } from './services/api';
import { RecoilRoot } from 'recoil';
import useCachedResources from './hooks/useCachedResources';
import useColorScheme from './hooks/useColorScheme';
import Navigation from './navigation';
import { NativeBaseProvider } from 'native-base';

import {
  useFonts,
  Lato_700Bold,
  Lato_400Regular,
  DelaGothicOne,
} from '@expo-google-fonts/lato';
// import LogRocket from '@logrocket/react-native';

export default function App() {
  const isLoadingComplete = useCachedResources();
  const colorScheme = useColorScheme();
  let [fontsLoaded] = useFonts({
    Lato_700Bold,
  });
  let [fontsDela] = useFonts({
    DelaGothicOne,
  });

  let [fontRegular] = useFonts({
    Lato_400Regular,
  });

  if (!isLoadingComplete || !fontsLoaded || !fontRegular || fontsDela) {
    return null;
  }

  LogBox.ignoreAllLogs();

  // LogBox.ignoreLogs([
  //   'componentWillMount',
  //   'Unknown',
  //   'componentWillReceiveProps',
  //   'VirtualizedLists',
  // ]);

  // LogRocket.init('vkwvfj/production-mobile-app');

  return (
    <SafeAreaProvider>
      <NativeBaseProvider>
        <ActionSheetProvider>
          <ApolloProvider client={apiClient}>
            <RecoilRoot>
              <Host>
                <Navigation colorScheme={colorScheme} />
              </Host>
              <StatusBar />
            </RecoilRoot>
          </ApolloProvider>
        </ActionSheetProvider>
      </NativeBaseProvider>
    </SafeAreaProvider>
  );
}
