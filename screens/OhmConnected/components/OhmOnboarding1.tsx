import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding1Props {
  onBackPress: () => void;
  onNextPress: () => void;
  titleText: string;
  bodyText: string;
  continueText: string;
}

const OhmOnboarding1 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
}: OhmOnboarding1Props) => {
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

export default OhmOnboarding1;
