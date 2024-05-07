import React from "react";
import Fork from "../../../../screens/HelmRedesign/Onboarding/Components/Fork";
import { Progress } from "../../../../screens/HelmRedesign/Onboarding/Components/HeaderComponent";
export default {
  title: "HelmRedesign/Compost/Onboarding",
};

export const Compost1 = {
  name: "Fork",
  render: () => (
    <Fork
      onBackPress={() => {}}
      titleText="Let’s get started."
      bodyText="Do you already separate your food scraps from the rest of your trash and put them in the green bin or a compost pile?"
      noButtonText="No"
      yesButtonText="Yes"
      notSureButtonText="Sometimes"
      onYesPress={() => {}}
      onNoButtonPress={() => {}}
      onNoSurePress={() => {}}
      headerProgress={Progress.firstStep}
      headerImageSource={require("../../../../assets/images/Fork_Image.png")}
    />
  ),
};
