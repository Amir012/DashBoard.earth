import { ImageTranslation } from "utils/LanguageData";
import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding2Props {
  titleText: string;
  bodyText: string;
  continueText: string;
  onBackPress: () => void;
  onNextPress: () => void;
  language?: any
}

const OhmOnboarding2 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
  language,
}: OhmOnboarding2Props) => {
  let imageIs = require("../../../assets/images/Ohm2.png");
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

export default OhmOnboarding2;
