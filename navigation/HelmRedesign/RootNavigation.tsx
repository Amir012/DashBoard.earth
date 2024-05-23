import React from "react";

import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useColorScheme } from "react-native";

import ForgotPasswordScreen from "screens/Auth/ForgotPassword";
import { AppUpdateScreen } from "screens/HelmRedesign/AppUpdateScreen";
import { LoadingScreen } from "screens/HelmRedesign/LoadingScreen";
import { NiceWorkModal } from "screens/HelmRedesign/NiceWorkModal";
import LAThankYouScreen from "screens/OnboardingScreens/Old/LAThankyouScreen";
import OnboardingCityScreen from "screens/OnboardingScreens/Old/OnboardingCityScreen";
import { OnboardingFirstScreen } from "screens/OnboardingScreens/OnboardingFirstScreen";
import { OnboardingForthScreen } from "screens/OnboardingScreens/OnboardingForthScreen";
import { OnboardingSecondScreen } from "screens/OnboardingScreens/OnboardingSecondScreen";
import { OnboardingThirdScreen } from "screens/OnboardingScreens/OnboardingThirdScreen";
import CompostSignInScreen from "screens/Tracking/BetaSignIn";
import BetaSocialSignUp from "screens/Tracking/BetaSocialSIgnUpScreen";
import Welcome1Screen from "screens/HelmRedesign/GettingStarted/Welcome1Screen";
import Welcome2Screen from "screens/HelmRedesign/GettingStarted/Welcome2Screen";
import ChooseAuthenticationScreen from "screens/HelmRedesign/Authentication/ChooseAuthenticationScreen";
import EmailAuthenticationScreen from "screens/HelmRedesign/Authentication/EmailAuthenticationScreen";
import NetworkErrorScreen from "screens/defaultScreen/NetworkErrorScreen";
import LinkingConfiguration from "../LinkingConfiguration";
import { BottomNavigationScreen } from "./BottomNavigation";
import { TransitNavigator } from "./actions/TransitNavigator";
import { RootStackParamList } from "./types";
import { CompostNavigator } from "./actions/CompostNavigator";
import EmailSignupScreen from "screens/HelmRedesign/Authentication/EmailSignupScreen";
import WebViewScreen from "screens/WebViewScreen";
import { PlantBasedNavigator } from "./actions/PlantBasedNavigator";
import { EWasteNavigator } from "./actions/EWasteNavigator";
import { OHMNavigator } from "./actions/OHMNavigator";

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
      <Stack.Screen name="AppUpdateScreen" component={AppUpdateScreen} />
      <Stack.Screen name="LoadingScreen" component={LoadingScreen} />
      <Stack.Screen
        name="BottomNavigation"
        component={BottomNavigationScreen}
        initialParams={{
          homeLabel: "Home",
          partnersLabel: "Partners",
          trackLabel: "Track",
          discoverLabel: "Discover",
          profileLabel: "Profile",
        }}
      />

      {/* Utility Screens */}
      <Stack.Screen name="NetworkErrorScreen" component={NetworkErrorScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="BetaSocialSignUp" component={BetaSocialSignUp} />

      {/* Onboarding Screens */}
      <Stack.Screen
        name="Onboarding1"
        component={OnboardingFirstScreen}
        options={{
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="Onboarding2"
        component={OnboardingSecondScreen}
        options={{
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="OnboardingCityScreen"
        component={OnboardingCityScreen}
      />
      <Stack.Screen name="LAThankYouScreen" component={LAThankYouScreen} />
      <Stack.Screen
        name="CompostSignInScreen"
        component={CompostSignInScreen}
      />
      <Stack.Screen
        name="Onboarding3"
        component={OnboardingThirdScreen}
        options={{
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="Onboarding4"
        component={OnboardingForthScreen}
        options={{
          gestureEnabled: false,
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
      <Stack.Screen
        name="EmailSignup"
        component={EmailSignupScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="WebView"
        component={WebViewScreen}
        options={{
          headerShown: false,
        }}
      />

      {/* Action Screens */}
      <Stack.Group>
        <Stack.Screen
          name="TransitActionNavigation"
          component={TransitNavigator}
        />
        <Stack.Screen
          name="CompostActionNavigation"
          component={CompostNavigator}
        />
        <Stack.Screen
          name="PlantBasedNavigation"
          component={PlantBasedNavigator}
        />
        <Stack.Screen
          name="EWasteActionNavigation"
          component={EWasteNavigator}
        />
         <Stack.Screen
          name="OHMActionNavigation"
          component={OHMNavigator}
        />
      </Stack.Group>

      <Stack.Group screenOptions={{ presentation: "modal" }}>
        <Stack.Screen name="NiceWorkModal" component={NiceWorkModal} />
      </Stack.Group>
    </Stack.Navigator>
  );
}

export function RootNavigator() {
  const colorScheme = useColorScheme();

  return (
    <NavigationContainer
      linking={LinkingConfiguration}
      theme={colorScheme === "dark" ? DarkTheme : DefaultTheme}
    >
      <Navigator />
    </NavigationContainer>
  );
}
