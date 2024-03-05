import OhmOnboarding from "./OhmOnboarding";

const OhmOnboarding2 = ({ onBackPress, onNextPress }) => {
  return (
     <OhmOnboarding
     imageSource={require("../../../assets/images/Ohm2.png")}
     onBackPress={onBackPress}
     titleText="How it works"
     bodyText="Link your SCE or SDG&E account so that OhmConnect can help you reduce your energy usage through alerts and smart home integrations during peak hours."
     continueText="Continue"
     onNextPress={onNextPress}
   />
  );
};

export default OhmOnboarding2;