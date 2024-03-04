import React from "react";
import { Progress } from "../../../../screens/Tracking/components/HeaderComponent";
import Fork from "../../../../screens/Tracking/components/Fork";

export default {
  title: "Compost/Screens",
};

export const ForkStory = {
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
