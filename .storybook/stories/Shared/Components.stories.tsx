import React, { useState } from "react";
import { View } from "react-native";
import ChoiceButton from "../../../components/ChoiceButton";
import NextButton from "../../../components/NextButton";
import PrimaryButton from "../../../components/PrimaryButton";
import StreakCounter from "../../../components/StreakComponent";
import LargePrimaryButton from "../../../components/LargePrimaryButton";

// import StreakCounter from "components/StreakComponent";
export default {
  title: "Shared/Components",
};

export const ChoiceButtonStory = {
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

export const NextButtondStory = {
  name: "Next Button",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <NextButton onPress={() => {}} />
    </View>
  ),
};
export const PrimaryButtonStory = {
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

export const Sprout = {
  name: "Sprout",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <StreakCounter currentStreak={0} streakText={""} reward={"sprouts"} />
    </View>
  ),
};

export const LargePrimaryButtonStory = {
  name: "Large Primary Button",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 15 }}>
      <LargePrimaryButton titleText={"Text"} onPress={() => {}} />
    </View>
  ),
};