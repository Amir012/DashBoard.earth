import React from "react";
import { ComponentMeta, Meta } from "@storybook/react-native";
import { OnboardingThirdScreen } from "../../screens/OnboardingScreens/OnboardingThirdScreen/OnboardingThirdScreen";
import { RecoilRoot } from "recoil";
import { NavigationContainer } from "@react-navigation/native";
export default {
  title: "OnBoardingScreen3/Screen",
} as ComponentMeta<typeof OnboardingThirdScreen>;
export const OnboardingScreen3 = () => (
  <NavigationContainer>
    <RecoilRoot>
      <OnboardingThirdScreen />
    </RecoilRoot>
  </NavigationContainer>
);
