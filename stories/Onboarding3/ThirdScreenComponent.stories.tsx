import React from "react";
import {  ComponentMeta, Story } from "@storybook/react-native";
import { OnboardingBackground } from "../../screens/OnboardingScreens/components/OnboardingBackground";

export default {
  title: "OnBoardingScreen3/Component", // Title for the entire story file
} as ComponentMeta<any>;




const Template3: Story<typeof OnboardingBackground> = (args) => <OnboardingBackground {...args} />;
export const BackgroundImage = Template3.bind({});
BackgroundImage.args = {
  // Define default props for Component3
};
