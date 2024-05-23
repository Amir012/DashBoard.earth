import { useNavigation } from "@react-navigation/native";

import { Progress } from "../Components/HeaderComponent";
import Fork from "../Components/Fork";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

interface Props {
  route: any;
}

const EWasteOnbarding1: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNoPress = () => {
    navigation.navigate("EWasteNoOnboarding", route?.params);
  };

  const onYesPress = () => {
    navigation.navigate("EWasteYesOnboarding", route?.params);
  };

  return (
    <Fork
      PlantStyle={true}
      headerImageSource={require("assets/images/EWaste-fork.png")}
      onBackPress={onBackPress}
      titleText={LanguageTranslation("EWASTE_ONBOARDING_FORK_HEADER", language)}
      bodyText={LanguageTranslation("EWASTE_ONBOARDING_FORK_BODY", language)}
      noButtonText={LanguageTranslation("EWASTE_ONBOARDING_FORK_NO", language)}
      yesButtonText={LanguageTranslation("EWASTE_ONBOARDING_FORK_YES", language)}
      headerProgress={Progress.firstStep}
      PlantBasedOnboarding={true}
      onYesPress={onYesPress}
      onNoButtonPress={onNoPress}
    />
  );
};

export default EWasteOnbarding1;
