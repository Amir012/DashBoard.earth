import React from "react";
import { ComponentMeta, Meta } from "@storybook/react-native";
import { OnboardingSecondScreen } from "../OnBoardingSecondScreen/OnboardingSecondScreen";
import { RecoilRoot } from "recoil";
export default {
  title:"OnBoardingScreen2/Screen",
} as ComponentMeta<typeof OnboardingSecondScreen>;
export const SecondOnboardingScreen = () => (
  <RecoilRoot><OnboardingSecondScreen /></RecoilRoot>
);
