import React from "react";
import { StatusBar } from "expo-status-bar";
import { LogBox } from "react-native";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import { Host } from "react-native-portalize";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ApolloProvider } from "@apollo/client";
import { apiClient, apiClient2 } from "./services/api";
import { RecoilRoot } from "recoil";
import useCachedResources from "./hooks/useCachedResources";
import useColorScheme from "./hooks/useColorScheme";
import Navigation from "./navigation";
import { NativeBaseProvider } from "native-base";
import { initializeApp } from "firebase/app";
import LogRocket from "@logrocket/react-native";
import appsFlyer from "react-native-appsflyer";

import {
  useFonts,
  Lato_700Bold,
  Lato_400Regular,
  DelaGothicOne,
} from "@expo-google-fonts/lato";
import { UserSettingsProvider } from "context/UserSettingsProvider";
import { SproutsProvider } from "context/SproutsProvider";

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

  LogRocket.init("vkwvfj/production-mobile-app", {
    console: {
      isEnabled: false,
    },
  });

  LogBox.ignoreAllLogs();

  LogBox.ignoreLogs([
    "componentWillMount",
    "Unknown",
    "componentWillReceiveProps",
    "VirtualizedLists",
    "EventEmitter.removeListener",
    `Can't perform a React state`,
    "VirtualizedLists should never be nested",
  ]);
  LogBox.ignoreLogs(["VirtualizedLists should never be nested"]);

  const firebaseConfig: any = {
    apiKey:
      "AAAADV6UpsE:APA91bHop9TZ22aekZa35-buVMCD92nNmRzBJsoAORiHDWwR438WD3QEfJvFq7s8hIqYawezWr8YotFg3GeROcjdHBr16cqdo2IoLkdyfGczWGKty31dO54e5xfD5NpIPQjYu20mHJ0C",
    authDomain: "dashboard-earth-c28ea.firebaseapp.com",
    databaseURL: "https://dashboard-earth-c28ea.firebaseio.com",
    projectId: "dashboard-earth-c28ea",
    storageBucket: "dashboard-earth-c28ea.appspot.com",
    messagingSenderId: 57421375169,
  };

  appsFlyer.initSdk(
    {
      devKey: "bpxnejQNSSoSFkTYZjCTiW",
      isDebug: false,
      appId: "id1444355623",
      onInstallConversionDataListener: true, //Optional
      onDeepLinkListener: true, //Optional
      timeToWaitForATTUserAuthorization: 10, //for iOS 14.5
    },
    (result) => {
      console.log(result);
    },
    (error) => {
      console.error(error);
    }
  );

  initializeApp(firebaseConfig);

  return (
    <SafeAreaProvider>
      <NativeBaseProvider>
        <ActionSheetProvider>
          <Host>
            <ApolloProvider client={apiClient}>
              <RecoilRoot>
                <UserSettingsProvider>
                  <SproutsProvider>
                    <StatusBar style={"dark"} />
                    <Navigation colorScheme={colorScheme} />
                  </SproutsProvider>
                </UserSettingsProvider>
              </RecoilRoot>
            </ApolloProvider>
            <ApolloProvider client={apiClient2}>
              {/* Any components that need to use apiClient2 */}
            </ApolloProvider>
          </Host>
        </ActionSheetProvider>
      </NativeBaseProvider>
    </SafeAreaProvider>
  );
}
