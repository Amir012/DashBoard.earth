import React from "react";
import { ComponentMeta, StoryObj } from "@storybook/react-native";
import { OnboardingBackground } from "../../screens/OnboardingScreens/components/OnboardingBackground";
import { View } from "react-native";
import ChoiceButton from "components/ChoiceButton";
import NextButton from "components/NextButton";

export default {
  title: "Shared/Components",
} as ComponentMeta<any>;

export const ChoiceButtonStory: StoryObj<typeof ChoiceButton> = {
  name: "Choice Button",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
      }}
    >
      <ChoiceButton onPress={() => {}} titleText="Title" />
    </View>
  ),
};

export const NextButtondStory: StoryObj<typeof OnboardingBackground> = {
  name: "Next Button",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <NextButton onPress={() => {}} />
    </View>
  ),
};
