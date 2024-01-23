import React from "react";
import { ComponentMeta, StoryObj } from "@storybook/react-native";
import { OnboardingBackground } from "../../screens/OnboardingScreens/components/OnboardingBackground";
import { View } from "react-native";
import ChoiceButton from "components/ChoiceButton";
import NextButton from "components/NextButton";
import Button from "components/Button";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import StreakCounter from "components/StreakComponent";
// import StreakCounter from "components/StreakComponent";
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
export const CustomButton: StoryObj<typeof Button> = {
  name: "Custom Button",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button
        style={{
          flex: 1,
          ...Typography.gilroy_medium,
          backgroundColor: Colors.primaryGround900,
          maxHeight: 56,
          width: "90%",
          borderRadius: 100,
          alignItems: "center",
          justifyContent: "center",
        }}
        labelStyle={{
          color: Colors.white,
          ...Typography.Actiontitles,
        }}
        label={"Done"}
      />
    </View>
  ),
};
export const Sprout: StoryObj<typeof StreakCounter> = {
  name: "Sprout",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <StreakCounter currentStreak={0} streakText={""} reward={"sprouts"} />
    </View>
  ),
};
