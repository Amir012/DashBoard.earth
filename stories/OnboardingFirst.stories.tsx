import React from "react";
import { OnboardingFirst } from "../screens/OnboardingScreens/components/OnboardingFirst";
import { ComponentMeta } from "@storybook/react-native";
import { OnboardingBackground } from "screens/OnboardingScreens/components/OnboardingBackground";

export default {
  title: "Screens/Onboarding",
} as ComponentMeta<typeof OnboardingFirst>;

export const Background = {
  render: () => <OnboardingBackground>
    <></>
  </OnboardingBackground>
}

export const FirstStep = {
  render: () => <OnboardingFirst onGetStarted={() => {}} onLogin={() => {}} />,
};
