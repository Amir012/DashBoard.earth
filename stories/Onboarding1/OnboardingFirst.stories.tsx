import React from "react";
import { OnboardingFirst } from "../../screens/OnboardingScreens/OnboardingFirst/OnboardingFirst";
import { ComponentMeta, Meta, StoryObj } from "@storybook/react-native";
import { OnboardingBackground } from "screens/OnboardingScreens/components/OnboardingBackground";
import { RecoilRoot } from "recoil";
import { ApolloProvider } from "@apollo/client";
import { apiClient, apiClient2 } from "services/api";
import { Host } from "react-native-portalize";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NativeBaseProvider } from "native-base";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import { NotificationsProvider } from "context/NotificationsProvider";
import { UserProvider } from "context/UserProvider";
import { ImpactProvider } from "context/ImpactProvider";
import { ActionsProvider } from "context/ActionsProvider";
import { SproutsProvider } from "context/SproutsProvider";
import { StatusBar } from "expo-status-bar";
import Navigation from "navigation";
import useColorScheme from "hooks/useColorScheme";

export default {
  title:"OnBoardingScreen/Screen",
} as ComponentMeta<typeof OnboardingFirst>;


export const OnboardingFirstScreen = () => (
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
                          <Navigation colorScheme={useColorScheme} />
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
);
