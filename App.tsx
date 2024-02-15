import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { LogBox, Platform } from "react-native";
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
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import {
  useFonts,
  Lato_700Bold,
  Lato_400Regular,
  DelaGothicOne,
} from "@expo-google-fonts/lato";
import { UserProvider } from "context/UserProvider";
import { SproutsProvider } from "context/SproutsProvider";
import { Settings } from "react-native-fbsdk-next";
import { NotificationsProvider } from "context/NotificationsProvider";
import { ActionsProvider } from "context/ActionsProvider";
import { ImpactProvider } from "context/ImpactProvider";
import { remoteConfigService } from "services/remoteConfig";

const tracking = () => {
  if (Platform.OS === "ios") {
    requestTrackingPermissionsAsync().then(({ status }: { status: string }) => {
      if (status === "granted") {
        Settings.setAdvertiserTrackingEnabled(true);
      }
    });
  }
};

tracking();

remoteConfigService.init();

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

  LogBox.ignoreLogs([
    'In React 18, SSRProvider is not necessary and is a noop. You can remove it from your app.',
  ]);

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

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NativeBaseProvider>
          <ActionSheetProvider>
            <Host>
              <ApolloProvider client={apiClient}>
                <RecoilRoot>
                  <NotificationsProvider>
                    <UserProvider>
                      <ImpactProvider>
                        <ActionsProvider>
                          <SproutsProvider>
                            <StatusBar style={"dark"} />
                            <Navigation colorScheme={colorScheme} />
                          </SproutsProvider>
                        </ActionsProvider>
                      </ImpactProvider>
                    </UserProvider>
                  </NotificationsProvider>
                </RecoilRoot>
              </ApolloProvider>
              <ApolloProvider client={apiClient2}>
                {/* Any components that need to use apiClient2 */}
              </ApolloProvider>
            </Host>
          </ActionSheetProvider>
        </NativeBaseProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
