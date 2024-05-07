import React from "react";
import OhmOnboarding2 from "../../../screens/OhmConnected/components/OhmOnboarding2";

export default {
  title: "OhmConnect/Screens",
};

export const OhmOnboarding2Story = {
  name: "Onboarding 2",
  render: () => (
    <OhmOnboarding2
      bodyText="Link your SCE or SDG&E account so that OhmConnect can help you reduce your energy usage through alerts and smart home integrations during peak hours."
      continueText="Continue"
      titleText="How it works"
      onBackPress={() => {}}
      onNextPress={() => {}}
    />
  ),
};
