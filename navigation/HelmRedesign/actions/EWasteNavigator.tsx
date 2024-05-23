import React from "react";

import {
  StackScreenProps,
  createStackNavigator,
} from "@react-navigation/stack";

import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { RootStackParamList, EWasteNavigatorParamList } from "../types";
import EWasteOnboarding1 from "screens/HelmRedesign/Onboarding/EWaste/EWasteOnboarding1";
import EWasteNoOnboarding from "screens/HelmRedesign/Onboarding/EWaste/EWasteNoOnboarding";
import EWasteYesOnboarding from "screens/HelmRedesign/Onboarding/EWaste/EWasteYesOnboarding";

const Stack = createStackNavigator<EWasteNavigatorParamList>();

const EWasteOnboarding1Screen = ({
  route,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteOnboarding1">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteOnboarding1 route={route} />
    </ScreenWrapper>
  );
};

const EWasteNoOnboardingScreen = ({
  route
}: StackScreenProps<EWasteNavigatorParamList, "EWasteNoOnboarding">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteNoOnboarding route={route} />
    </ScreenWrapper>
  );
};

const EWasteYesOnboardingScreen = ({
  route
}: StackScreenProps<EWasteNavigatorParamList, "EWasteYesOnboarding">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteYesOnboarding route={route} />
    </ScreenWrapper>
  );
};

export function EWasteNavigator({
  route,
}: StackScreenProps<RootStackParamList, "EWasteActionNavigation">) {
  return (
    <Stack.Navigator
      initialRouteName="EWasteOnboarding1"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="EWasteOnboarding1"
        component={EWasteOnboarding1Screen}
      />
      <Stack.Screen
        name="EWasteNoOnboarding"
        component={EWasteNoOnboardingScreen}
      />
      <Stack.Screen
        name="EWasteYesOnboarding"
        component={EWasteYesOnboardingScreen}
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
      />
    </Stack.Navigator>
  );
}
