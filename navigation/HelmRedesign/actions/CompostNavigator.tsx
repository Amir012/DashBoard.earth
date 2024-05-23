import React from "react";

import {
  StackScreenProps,
  createStackNavigator,
} from "@react-navigation/stack";

import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { RootStackParamList, CompostNavigatorParamList } from "../types";
import { Start } from "screens/HelmRedesign/Onboarding/CompostAction/StartScreen";
import { Yes1 } from "screens/HelmRedesign/Onboarding/CompostAction/Yes1Screen";
import { Yes2 } from "screens/HelmRedesign/Onboarding/CompostAction/Yes2Screen";
import { No1 } from "screens/HelmRedesign/Onboarding/CompostAction/No1Screen";
import { No2 } from "screens/HelmRedesign/Onboarding/CompostAction/No2Screen";
import { No3 } from "screens/HelmRedesign/Onboarding/CompostAction/No3Screen";

const Stack = createStackNavigator<CompostNavigatorParamList>();

function StartScreen({
  navigation,
}: StackScreenProps<CompostNavigatorParamList, "Start">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <Start navigation={navigation} />
    </ScreenWrapper>
  );
}

function Yes1Screen({
  navigation,
}: StackScreenProps<CompostNavigatorParamList, "Yes1">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <Yes1 navigation={navigation} />
    </ScreenWrapper>
  );
}

function Yes2Screen({
  navigation,
  route,
}: StackScreenProps<CompostNavigatorParamList, "Yes2">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <Yes2 navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

function No1Screen({
  navigation,
}: StackScreenProps<CompostNavigatorParamList, "No1">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <No1 navigation={navigation} />
    </ScreenWrapper>
  );
}

function No2Screen({
  navigation,
}: StackScreenProps<CompostNavigatorParamList, "No2">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <No2 navigation={navigation} />
    </ScreenWrapper>
  );
}

function No3Screen({
  navigation,
  route,
}: StackScreenProps<CompostNavigatorParamList, "No3">) {
  return (
    <ScreenWrapper backgroundColor="#FFF" paddingHorizontal={0}>
      <No3 navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

export function CompostNavigator({
  route,
}: StackScreenProps<RootStackParamList, "CompostActionNavigation">) {
  return (
    <Stack.Navigator
      initialRouteName="Start"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Start" component={StartScreen} />
      <Stack.Screen name="Yes1" component={Yes1Screen} />
      <Stack.Screen
        name="Yes2"
        component={Yes2Screen}
        initialParams={route.params}
      />
      <Stack.Screen name="No1" component={No1Screen} />
      <Stack.Screen name="No2" component={No2Screen} />
      <Stack.Screen
        name="No3"
        component={No3Screen}
        initialParams={route.params}
      />
    </Stack.Navigator>
  );
}
