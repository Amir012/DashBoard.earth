import React from "react";

import {
  StackScreenProps,
  createStackNavigator,
} from "@react-navigation/stack";

import NoPlantBasedScreen from "screens/HelmRedesign/Onboarding/PlantBased/NoPlantBasedScreen";
import PlantBasedOnboarding1Screen from "screens/HelmRedesign/Onboarding/PlantBased/PlantBasedOnboarding1Screen";
import YesPlantBasedScreen from "screens/HelmRedesign/Onboarding/PlantBased/YesPlantBasedScreen";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { RootStackParamList, PlantBasedNavigatorParamList } from "../types";

const Stack = createStackNavigator<PlantBasedNavigatorParamList>();

const OnboardingFirstScreen = ({
  route,
}: StackScreenProps<PlantBasedNavigatorParamList, "OnboardingFirstScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <PlantBasedOnboarding1Screen route={route} />
    </ScreenWrapper>
  );
};

const OnboardingNoScreen = ({
  route,
}: StackScreenProps<PlantBasedNavigatorParamList, "OnboardingNoScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <NoPlantBasedScreen route={route} />
    </ScreenWrapper>
  );
}

const OnboardingYesScreen = ({
  route,
}: StackScreenProps<PlantBasedNavigatorParamList, "OnboardingYesScreen">) => {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <YesPlantBasedScreen route={route} />
    </ScreenWrapper>
  );
}

export function PlantBasedNavigator({
  route,
}: StackScreenProps<RootStackParamList, "PlantBasedNavigation">) {
  return (
    <Stack.Navigator
      initialRouteName="OnboardingFirstScreen"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="OnboardingFirstScreen"
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
        component={OnboardingFirstScreen}
      />
      <Stack.Screen
        name="OnboardingNoScreen"
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
        component={OnboardingNoScreen}
      />
      <Stack.Screen
        name="OnboardingYesScreen"
        initialParams={{ trackId: route.params.trackId, id: route.params.id }}
        component={OnboardingYesScreen}
      />
    </Stack.Navigator>
  );
}
