import React from "react";
import OhmOnboarding1 from "../../../screens/OhmConnected/components/OhmOnboarding1";
import { View } from "react-native";

export default {
  title: "OhmConnect/Screens",
};

export const OhmOnboarding1Story = {
  name: "Onboarding 1",
  render: () => (
    <View style={{ flex: 1 }}>
      <OhmOnboarding1
        bodyText="OhmConnect is a free service that rewards you for saving energy when it matters most to the grid and the environment."
        continueText="Continue"
        titleText="Let’s get started."
        onBackPress={() => {}}
        onNextPress={() => {}}
      />
    </View>
  ),
};
