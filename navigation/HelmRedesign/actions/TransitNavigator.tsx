import React from "react";

import {
  StackScreenProps,
  createStackNavigator,
} from "@react-navigation/stack";

import { TransitOnBoarding } from "screens/HelmRedesign/Onboarding/TransitAction/TransitOnboarding";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { RootStackParamList, TransitNavigatorParamList } from "../types";

const Stack = createStackNavigator<TransitNavigatorParamList>();

function OnboardingScreen({
  navigation,
  route,
}: StackScreenProps<TransitNavigatorParamList, "Onboarding">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <TransitOnBoarding navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

export function TransitNavigator({
  route,
}: StackScreenProps<RootStackParamList, "TransitActionNavigation">) {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Onboarding"
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
        component={OnboardingScreen}
      />
    </Stack.Navigator>
  );
}
