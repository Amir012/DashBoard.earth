import React from "react";
import OhmOnboarding3 from "../../../screens/OhmConnected/components/OhmOnboarding3";

export default {
  title: "OhmConnect/Screens",
};

export const OhmOnboarding3Story = {
  name: "Onboarding 3",
  render: () => (
    <OhmOnboarding3
      bodyText="Utility providers pay OhmConnect for those savings, and then OhmConnect passes along those payments to participants like you!"
      continueText="Continue"
      titleText="How it works"
      onBackPress={() => {}}
      onNextPress={() => {}}
    />
  ),
};
