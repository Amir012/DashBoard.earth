import React from "react";
import ForkNext from "../../../../screens/HelmRedesign/Onboarding/Components/NextFork";
export default {
  title: "HelmRedesign/Transit",
};

export const TransitOnboarding = {
  name: "Onboarding 1",
  render: () => (
    <ForkNext
    loading={false}
    headerImageSource={require("../../../../assets/images/Transit.png")}
    bodyText1={"Every time you walk, bike, or take public transit, you're helping reduce toxic emissions in the LA air we breathe. \n\nEarn 3 sprouts each day you log."}
    ButtonText={"Continue"}
    titleText={"Here’s how it works"}
    onBackPress={()=>{}}
    onNextPress={()=>{}}
  />
  ),
};
