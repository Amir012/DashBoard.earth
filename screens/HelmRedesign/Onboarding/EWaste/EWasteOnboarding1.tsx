import { useNavigation } from "@react-navigation/native";
import { Progress } from "../Components/HeaderComponent";
import Fork from "../Components/Fork";
import { analyticsService } from "services/analytics";
import { LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";

interface Props {
  route: any;
}

const EWasteOnbarding1: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    analyticsService.track({
      event: "clicked_ewaste_fork_yes",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteNoOnboarding", route?.params);
  };

  const onNoPress = () => {
    analyticsService.track({
      event: "clicked_ewaste_fork_no",
      userId: loggedInUserId,
    });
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
