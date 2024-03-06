import { LanguageTranslation } from "utils/LanguageData";
import OhmOnboarding2 from "../components/OhmOnboarding2";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";

interface OhmOnboarding2Props {
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding2Screen = ({
  onNextPress,
  onBackPress,
}: OhmOnboarding2Props) => {
  const language = useRecoilState(LanguageData);
  return (
    <OhmOnboarding2
      bodyText={LanguageTranslation("OHM_ONBOARDING_2_BODY", language)}
      continueText={LanguageTranslation("CONTINUE", language)}
      titleText={LanguageTranslation("OHM_ONBOARDING_2_TITLE", language)}
      onBackPress={onNextPress}
      onNextPress={onBackPress}
    />
  );
};

export default OhmOnboarding2Screen;
