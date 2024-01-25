import React, { useState } from "react";
import { ComponentMeta, StoryObj } from "@storybook/react-native";
import { OnboardingBackground } from "../../screens/OnboardingScreens/components/OnboardingBackground";
import { View } from "react-native";
import ChoiceButton from "components/ChoiceButton";
import NextButton from "components/NextButton";
import PrimaryButton from "components/PrimaryButton";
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
export const PrimaryButtonStory: StoryObj<typeof PrimaryButton> = {
  name: "Primary Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return(
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <PrimaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
        />
      </View>
    )
  },
};
export const Sprout: StoryObj<typeof StreakCounter> = {
  name: "Sprout",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <StreakCounter currentStreak={0} streakText={""} reward={"sprouts"} />
    </View>
  ),
};
