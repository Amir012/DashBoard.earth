import React from "react";
import OhmConnectSteps from "../../../screens/OhmConnected/components/OhmConnectSteps";
import { View } from "react-native";

export default {
  title: "OhmConnect/Screens",
};

export const OhmConnectStepsStory = {
  name: "Ohm Connect Steps",
  render: () => (
    <View style={{ flex: 1 }}>
      <OhmConnectSteps
        title="Earn 20 sprouts by signing up for OhmConnect!"
        step1NameText="Step 1"
        step1TitleText="Sign up for OhmConnect"
        step1BodyText="You’ll enter your zip code, link your SCE or SDG&E account to OhmConnect, and answer a few questions about your energy usage."
        step1ActionText={"Sign up for OhmConnect →"}
        onStep1ActionPress={() => {}}
        step2NameText="Step 2"
        step2TitleText="Take a screenshot"
        step2BodyText="Once you’ve made your account, grab a screenshot of your OhmConnect home page to show us you’ve signed up."
        onStep2ActionPress={() => {}}
        step3NameText="Step 3"
        step3TitleText="Return to this page, upload your screenshot, and earn 20 sprouts!"
        step3ActionText={"Upload screenshot →"}
        onStep3ActionPress={() => {}}
      />
    </View>
  ),
};
