import React from "react";
import { ComponentMeta, Meta } from "@storybook/react-native";
import { OnboardingSecondScreen } from "../../screens/OnboardingScreens/OnBoardingSecondScreen/OnboardingSecondScreen";
import { RecoilRoot } from "recoil";
import { NavigationContainer } from "@react-navigation/native";
export default {
  title:"OnBoardingScreen2/Screen",
} as ComponentMeta<typeof OnboardingSecondScreen>;
export const SecondOnboardingScreen = () => (
  <NavigationContainer>
  <RecoilRoot>
    <OnboardingSecondScreen />
  </RecoilRoot>
</NavigationContainer>
);
