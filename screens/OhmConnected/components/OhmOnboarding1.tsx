import { ImageTranslation } from "utils/LanguageData";
import OhmOnboarding from "./OhmOnboarding";

interface OhmOnboarding1Props {
  onBackPress: () => void;
  onNextPress: () => void;
  titleText: string;
  bodyText: string;
  continueText: string;
  language?: any;
  imageIs?:any;
  Loading?:boolean
}

const OhmOnboarding1 = ({
  titleText,
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
  imageIs,
  language,
  Loading,
}: OhmOnboarding1Props) => {  
  return (
    <OhmOnboarding
      Loading={Loading}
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
