import { useRecoilValue } from "recoil";
import { StackScreenProps } from "@react-navigation/stack";

import { Progress } from "../Components/HeaderComponent";
import Fork from "../Components/Fork";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { EWasteNavigatorParamList } from "navigation/HelmRedesign/types";
import { LanguageTranslation } from "utils/LanguageData";

type Props = StackScreenProps<EWasteNavigatorParamList, "EWasteOnboarding1">;

const EWasteOnboarding1: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    analyticsService.track({
      event: "clicked_ewaste_fork_yes",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteYesOnboarding", {});
  };

  const onNoPress = () => {
    analyticsService.track({
      event: "clicked_ewaste_fork_no",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteNoOnboarding", {});
  };

  return (
    <Fork
      PlantStyle={true}
      headerImageSource={require("assets/images/EWaste-fork.png")}
      onBackPress={onBackPress}
      titleText={LanguageTranslation("EWASTE_ONBOARDING_FORK_HEADER", language)}
      bodyText={LanguageTranslation("EWASTE_ONBOARDING_FORK_BODY", language)}
      noButtonText={LanguageTranslation("EWASTE_ONBOARDING_FORK_NO", language)}
      yesButtonText={LanguageTranslation(
        "EWASTE_ONBOARDING_FORK_YES",
        language
      )}
      headerProgress={Progress.firstStep}
      onYesPress={onYesPress}
      onNoButtonPress={onNoPress}
      secondaryNoButton
    />
  );
};

export default EWasteOnboarding1;
