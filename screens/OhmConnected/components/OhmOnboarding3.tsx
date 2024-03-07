import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding3Props {
  titleText: string;
  bodyText: string;
  continueText: string;
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding3 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
}: OhmOnboarding3Props) => {
  return (
    <OhmOnboarding
      imageSource={require("../../../assets/images/Ohm1.png")}
      onBackPress={onBackPress}
      titleText={titleText}
      bodyText={bodyText}
      continueText={continueText}
      onNextPress={onNextPress}
    />
  );
};

export default OhmOnboarding3;
