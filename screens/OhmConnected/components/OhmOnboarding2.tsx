import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding2Props {
  titleText: string;
  bodyText: string;
  continueText: string;
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding2 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
}: OhmOnboarding2Props) => {
  return (
    <OhmOnboarding
      imageSource={require("../../../assets/images/Ohm2.png")}
      onBackPress={onBackPress}
      titleText={titleText}
      bodyText={bodyText}
      continueText={continueText}
      onNextPress={onNextPress}
    />
  );
};

export default OhmOnboarding2;
