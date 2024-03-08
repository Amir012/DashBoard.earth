import { ImageTranslation } from "utils/LanguageData";
import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding3Props {
  titleText: string;
  bodyText: string;
  continueText: string;
  onBackPress: () => void;
  onNextPress: () => void;
  language?: any;
}

const OhmOnboarding3 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
  language,
}: OhmOnboarding3Props) => {
  let imageIs = ImageTranslation("OHMCONNECT_ONBOARDING_3_PHOTO", language)
    ? { uri: ImageTranslation("OHMCONNECT_ONBOARDING_3_PHOTO", language) }
    : require("../../../assets/images/Ohm1.png");
  return (
    <OhmOnboarding
      imageSource={imageIs}
      onBackPress={onBackPress}
      titleText={titleText}
      bodyText={bodyText}
      continueText={continueText}
      onNextPress={onNextPress}
    />
  );
};

export default OhmOnboarding3;
