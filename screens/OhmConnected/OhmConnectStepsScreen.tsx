import OhmConnectSteps from "./components/OhmConnectSteps";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useRecoilState } from "recoil";

interface OhmConnectStepsScreenProps {
  onStep1ActionPress: () => void;
  onStep2ActionPress: () => void;
  onStep3ActionPress: () => void;
}

const OhmConnectStepsScreen = ({
  onStep1ActionPress,
  onStep2ActionPress,
  onStep3ActionPress,
}: OhmConnectStepsScreenProps) => {
  const language = useRecoilState(LanguageData);

  return (
    <OhmConnectSteps
      onStep1ActionPress={onStep1ActionPress}
      onStep2ActionPress={onStep2ActionPress}
      onStep3ActionPress={onStep3ActionPress}
      step1ActionText={LanguageTranslation(
        "OHM_CONNECT_STEPS_ACTION",
        language
      )}
      step1BodyText={LanguageTranslation("OHM_CONNECT_STEPS_BODY", language)}
      step1NameText={LanguageTranslation("OHM_CONNECT_STEPS_NAME", language)}
      step1TitleText={LanguageTranslation("OHM_CONNECT_STEPS_TITLE", language)}
      step2BodyText={LanguageTranslation("OHM_CONNECT_STEPS_BODY", language)}
      step2NameText={LanguageTranslation("OHM_CONNECT_STEPS_NAME", language)}
      step2TitleText={LanguageTranslation("OHM_CONNECT_STEPS_TITLE", language)}
      step3ActionText={LanguageTranslation(
        "OHM_CONNECT_STEPS_ACTION",
        language
      )}
      step3NameText={LanguageTranslation("OHM_CONNECT_STEPS_NAME", language)}
      step3TitleText={LanguageTranslation("OHM_CONNECT_STEPS_TITLE", language)}
      title={LanguageTranslation("OHM_CONNECT_STEPS_TITLE", language)}
    />
  );
};

export default OhmConnectStepsScreen;
