import React from "react";

import { createStackNavigator } from "@react-navigation/stack";
import { useColorScheme } from "react-native";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";

import { AppUpdateScreen } from "screens/HelmRedesign/AppUpdateScreen";
import LinkingConfiguration from "../LinkingConfiguration";
import { BottomNavigationScreen } from "./BottomNavigation";
import { RootStackParamList } from "./types";
import NetworkErrorScreen from "screens/defaultScreen/NetworkErrorScreen";
import ForgotPasswordScreen from "screens/Auth/ForgotPassword";
import { OnboardingFirstScreen } from "screens/OnboardingScreens/OnboardingFirstScreen";
import { LoadingScreen } from "screens/HelmRedesign/LoadingScreen";
import { OnboardingSecondScreen } from "screens/OnboardingScreens/OnboardingSecondScreen";
import OnboardingCityScreen from "screens/OnboardingScreens/Old/OnboardingCityScreen";
import CompostSignInScreen from "screens/Tracking/BetaSignIn";
import { OnboardingThirdScreen } from "screens/OnboardingScreens/OnboardingThirdScreen";
import { OnboardingForthScreen } from "screens/OnboardingScreens/OnboardingForthScreen";
import BetaSocialSignUp from "screens/Tracking/BetaSocialSIgnUpScreen";
import LAThankYouScreen from "screens/OnboardingScreens/Old/LAThankyouScreen";
import Welcome1Screen from "screens/HelmRedesign/GettingStarted/Wecome1Screen";
import Welcome2Screen from "screens/HelmRedesign/GettingStarted/Wecome2Screen";
import ChooseAuthenticationScreen from "screens/HelmRedesign/Authentication/ChooseAuthenticationScreen";
import EmailAuthentication from "screens/HelmRedesign/Authentication/components/EmailAuthentication";
import EmailAuthenticationScreen from "screens/HelmRedesign/Authentication/EmailAuthenticationScreen";

const Stack = createStackNavigator<RootStackParamList>();

function Navigator() {
  return (
    <Stack.Navigator
      id="RootNavigator"
      initialRouteName="AppUpdateScreen"
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Start up and main Screens */}
      <Stack.Screen
        name="AppUpdateScreen"
        component={AppUpdateScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="LoadingScreen"
        component={LoadingScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="BottomNavigation"
        component={BottomNavigationScreen}
        options={{
          headerShown: false,
        }}
      />

      {/* Utility Screens */}
      <Stack.Screen
        name="NetworkErrorScreen"
        component={NetworkErrorScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="BetaSocialSignUp"
        component={BetaSocialSignUp}
        options={{
          headerShown: false,
        }}
      />

      {/* Onboarding Screens */}
      <Stack.Screen
        name="Onboarding1"
        component={OnboardingFirstScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="Onboarding2"
        component={OnboardingSecondScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OnboardingCityScreen"
        component={OnboardingCityScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="LAThankYouScreen"
        component={LAThankYouScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostSignInScreen"
        component={CompostSignInScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding3"
        component={OnboardingThirdScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding4"
        component={OnboardingForthScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Welcome1"
        component={Welcome1Screen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Welcome2"
        component={Welcome2Screen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
       <Stack.Screen
        name="ChooseAuthentication"
        component={ChooseAuthenticationScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EmailAuthentication"
        component={EmailAuthenticationScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

export function RootNavigator() {
  const colorScheme = useColorScheme();

  return (
    <NavigationContainer
      linking={LinkingConfiguration}
      theme={colorScheme === "dark" ? DarkTheme : DefaultTheme}
      onStateChange={(state) => {
        console.log("RootNavigator state", state);
      }}
    >
      <Navigator />
    </NavigationContainer>
  );
}
