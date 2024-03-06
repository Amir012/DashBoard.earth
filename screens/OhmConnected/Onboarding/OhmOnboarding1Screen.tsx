import OhmOnboarding1 from "../components/OhmOnboarding1";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";

interface OhmOnboarding1Props {
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding1Screen = ({
  onBackPress,
  onNextPress,
}: OhmOnboarding1Props) => {
  const language = useRecoilState(LanguageData);

  return (
    <OhmOnboarding1
      bodyText={LanguageTranslation("TRACK_TAB_HEADER", language)}
      continueText={LanguageTranslation("CONTINUE", language)}
      titleText={LanguageTranslation("TRACK_TAB_HEADER", language)}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
    />
  );
};

export default OhmOnboarding1Screen;
