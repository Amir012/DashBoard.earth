import { ImageTranslation } from "utils/LanguageData";
import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding1Props {
  onBackPress: () => void;
  onNextPress: () => void;
  titleText: string;
  bodyText: string;
  continueText: string;
  language?: any;
}

const OhmOnboarding1 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
  language,
}: OhmOnboarding1Props) => {  
  let imageIs = ImageTranslation("OHMCONNECT_ONBOARDING_1_PHOTO", language)
    ? { uri: ImageTranslation("OHMCONNECT_ONBOARDING_1_PHOTO", language) }
    : require("../../../assets/images/Ohm3.png");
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

export default OhmOnboarding1;
