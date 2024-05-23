import React from "react";

import {
  StackScreenProps,
  createStackNavigator,
} from "@react-navigation/stack";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { RootStackParamList, OHMNavigatorParamList } from "../types";
import OHMOnboarding1 from "screens/HelmRedesign/Onboarding/OHM/OHMOnboarding1";
import OHMOnboarding2 from "screens/HelmRedesign/Onboarding/OHM/OHMOnboarding2";
import OHMOnboarding3 from "screens/HelmRedesign/Onboarding/OHM/OHMOnboarding3";
const Stack = createStackNavigator<OHMNavigatorParamList>();

const OHMOnboarding1Screen = ({
  route,
  navigation
}: StackScreenProps<OHMNavigatorParamList, "OHMOnboarding1">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <OHMOnboarding1 route={route} navigation={navigation} />
    </ScreenWrapper>
  );
};

const OHMOnboarding2Screen = ({
  route,
  navigation
}: StackScreenProps<OHMNavigatorParamList, "OHMOnboarding2">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <OHMOnboarding2 route={route} navigation={navigation}/>
    </ScreenWrapper>
  );
};

const OHMOnboarding3Screen = ({
  route,
  navigation
}: StackScreenProps<OHMNavigatorParamList, "OHMOnboarding3">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <OHMOnboarding3 route={route} navigation={navigation}/>
    </ScreenWrapper>
  );
};
export function OHMNavigator({
  route,
}: StackScreenProps<RootStackParamList, "OHMActionNavigation">) {
  return (
    <Stack.Navigator
      initialRouteName="OHMOnboarding1"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="OHMOnboarding1"
        component={OHMOnboarding1Screen}
      />
      <Stack.Screen
        name="OHMOnboarding2"
        component={OHMOnboarding2Screen}
      />
      <Stack.Screen
        name="OHMOnboarding3"
        component={OHMOnboarding3Screen}
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
      />
    </Stack.Navigator>
  );
}
