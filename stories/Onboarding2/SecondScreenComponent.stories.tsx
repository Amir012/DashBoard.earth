import React from "react";
import {  ComponentMeta, Story } from "@storybook/react-native";
import { OnboardingBackground } from "../../screens/OnboardingScreens/components/OnboardingBackground";
import CustomHeader from "screens/Beta/Component/HeaderComponent";
import { NavigationContainer } from "@react-navigation/native";

export default {
  title: "OnBoardingScreen2/Component", // Title for the entire story file
} as ComponentMeta<any>;

const Template: Story<{
  onPressBack: () => void;
  imageSource: any; // adjust the type according to your needs
}> = (args) => <NavigationContainer><CustomHeader {...args} /></NavigationContainer>;

export const Header = Template.bind({});
Header.args = {
  onPressBack: () => {
    console.log("Back button pressed!");
    // Add your navigation logic here
  },
  imageSource: require("../../assets/images/ProgressBarBeta_1.png"),
};


const Template3: Story<typeof OnboardingBackground> = (args) => <OnboardingBackground {...args} />;
export const BackgroundImage = Template3.bind({});
BackgroundImage.args = {
  // Define default props for Component3
};
