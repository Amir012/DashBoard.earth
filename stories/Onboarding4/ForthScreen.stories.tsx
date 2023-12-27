import React from "react";
import { ComponentMeta, Meta } from "@storybook/react-native";
import { OnboardingForthScreen } from "../../screens/OnboardingScreens/OnboardingForthScreen/OnboardingForthScreen";
import { NavigationContainer } from "@react-navigation/native";
import { RecoilRoot } from "recoil";

export default {
  title: "OnBoardingScreen4/Screen",
} as ComponentMeta<typeof OnboardingForthScreen>;

export const OnboardingScreen4: React.FC = () => (
  <NavigationContainer>
    <RecoilRoot>
      <OnboardingForthScreen />
    </RecoilRoot>
  </NavigationContainer>
);
