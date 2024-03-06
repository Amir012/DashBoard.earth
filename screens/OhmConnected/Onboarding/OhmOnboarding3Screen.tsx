import { LanguageTranslation } from "utils/LanguageData";
import OhmOnboarding3 from "../components/OhmOnboarding3";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";

interface OhmOnboarding3Props {
  onBackPress: () => void;
  onNextPress: () => void;
}

const OhmOnboarding3Screen = ({
  onBackPress,
  onNextPress,
}: OhmOnboarding3Props) => {
  const language = useRecoilState(LanguageData);

  return (
    <OhmOnboarding3
      bodyText={LanguageTranslation("OHM_ONBOARDING_2_BODY", language)}
      continueText={LanguageTranslation("CONTINUE", language)}
      titleText={LanguageTranslation("OHM_ONBOARDING_2_TITLE", language)}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
    />
  );
};

export default OhmOnboarding3Screen;
