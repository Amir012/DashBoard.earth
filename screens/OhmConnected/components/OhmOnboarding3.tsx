import { ImageTranslation } from "utils/LanguageData";
import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding3Props {
  titleText: string;
  bodyText: string;
  continueText: string;
  onBackPress: () => void;
  onNextPress: () => void;
  language?: any;
  loading?:boolean;
}

const OhmOnboarding3 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
  language,
  loading,
}: OhmOnboarding3Props) => {
  let imageIs = require("../../../assets/images/Ohm1.png");
  return (
    <OhmOnboarding
      imageSource={imageIs}
      onBackPress={onBackPress}
      titleText={titleText}
      bodyText={bodyText}
      continueText={continueText}
      onNextPress={onNextPress}
      Loading={loading}
    />
  );
};

export default OhmOnboarding3;
