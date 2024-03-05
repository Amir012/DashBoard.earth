import OhmOnboarding from "./OhmOnboarding";

const OhmOnboarding1 = ({ onBackPress, onNextPress }) => {
  return (
    <OhmOnboarding
      imageSource={require("../../../assets/images/Ohm1.png")}
      onBackPress={onBackPress}
      titleText="Let’s get started."
      bodyText="OhmConnect is a free service that rewards you for saving energy when it matters most to the grid and the environment."
      continueText="Continue"
      onNextPress={onNextPress}
    />
  );
};

export default OhmOnboarding1;
