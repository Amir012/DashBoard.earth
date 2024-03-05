import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding3Props {
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding3 = ({ onBackPress, onNextPress }: OhmOnboarding3Props) => {
  return <OhmOnboarding
    imageSource={require("../../../assets/images/Ohm3.png")}
    onBackPress={onBackPress}
    titleText="Let’s get started."
    bodyText="Utility providers pay OhmConnect for those savings, and then OhmConnect passes along those payments to participants like you!"
    continueText="Continue"
    onNextPress={onNextPress}
  />;
};

export default OhmOnboarding3;
