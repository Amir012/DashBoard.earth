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
      <OhmOnboarding1 onBackPress={() => {}} onNextPress={() => {}} />
    </View>
  ),
};
