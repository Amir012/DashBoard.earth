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
import { EWasteActionScreen as EWasteAction } from "screens/HelmRedesign/Onboarding/EWaste/EWasteActionScreen";
import { EWasteWebViewScreen as EWasteWebView } from "screens/HelmRedesign/Onboarding/EWaste/EWasteWebViewScreen";
import { EWasteMapScreen as EWasteMap } from "screens/HelmRedesign/Onboarding/EWaste/EWasteMapScreen";
import { EWasteImageUploadScreen as EWasteImageUpload } from "screens/HelmRedesign/Onboarding/EWaste/EWasteImageUploadScreen";

const Stack = createStackNavigator<EWasteNavigatorParamList>();

const EWasteOnboarding1Screen = ({
  navigation,
  route,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteOnboarding1">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteOnboarding1 route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const EWasteNoOnboardingScreen = ({
  navigation,
  route,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteNoOnboarding">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteNoOnboarding route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const EWasteYesOnboardingScreen = ({
  route,
  navigation,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteYesOnboarding">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteYesOnboarding route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const EWasteActionScreen = ({
  route,
  navigation,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteActionScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteAction route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const EWasteWebViewScreen = ({
  navigation,
  route,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteWebViewScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteWebView route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const EWasteMapScreen = ({
  navigation,
  route,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteMapScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteMap route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const EWasteImageUploadScreen = ({
  navigation,
  route,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteImageUploadScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <EWasteImageUpload route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

export function EWasteNavigator({
  route,
}: StackScreenProps<RootStackParamList, "EWasteActionNavigation">) {
  return (
    <Stack.Navigator
      initialRouteName={route.params.screen ?? "EWasteOnboarding1"}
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
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
        component={EWasteNoOnboardingScreen}
      />
      <Stack.Screen
        name="EWasteYesOnboarding"
        component={EWasteYesOnboardingScreen}
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
      />
      <Stack.Screen
        name="EWasteActionScreen"
        component={EWasteActionScreen}
        initialParams={{ userActionItemId: route.params.userActionItemId }}
      />
      <Stack.Screen
        name="EWasteWebViewScreen"
        component={EWasteWebViewScreen}
      />
      <Stack.Screen name="EWasteMapScreen" component={EWasteMapScreen} />
      <Stack.Screen
        name="EWasteImageUploadScreen"
        component={EWasteImageUploadScreen}
      />
    </Stack.Navigator>
  );
}
