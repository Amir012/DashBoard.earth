import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding2Props {
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding2 = ({ onBackPress, onNextPress }: OhmOnboarding2Props) => {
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