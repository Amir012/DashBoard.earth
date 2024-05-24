import { useRecoilValue } from "recoil";
import { StackNavigationProp } from "@react-navigation/stack";

import { LanguageData, LoggedInUserId } from "services/state";
import Fork from "../Components/Fork";
import { Progress } from "../Components/HeaderComponent";
import { LanguageTranslation } from "utils/LanguageData";
import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";

type Props = {
  navigation: StackNavigationProp<CompostNavigatorParamList, "Start">;
};

export function Start({ navigation }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    analyticsService.track({
      event: "MVP_question_screen_yes_clicked",
      userId: loggedInUserId,
    });
    ComposterAnalytics("Yes")
    navigation.navigate("Yes1");
  };

  const onNoPress = () => {
    analyticsService.track({
      event: "MVP_question_screen_no_clicked",
      userId: loggedInUserId,
    });
    ComposterAnalytics("No")
    navigation.navigate("No1");
  };
  const ComposterAnalytics=(Composter:any)=>{
    analyticsService.setCioUserProfile(loggedInUserId, {
      Composter: Composter || '',
      email: loggedInUserId,
    });
    analyticsService.setMixpanelUserProfile({
        Composter: Composter || '',
        email: loggedInUserId,
      });
  }
  return (
    <Fork
      onBackPress={onBackPress}
      titleText={LanguageTranslation("FORK_HEADER", language)}
      bodyText={LanguageTranslation("FORK_BODY", language)}
      yesButtonText={LanguageTranslation("FORK_ANSWER_1", language) ?? "Yes"}
      noButtonText={LanguageTranslation("FORK_ANSWER_2", language) ?? "No"}
      notSureButtonText={
        LanguageTranslation("FORK_ANSWER_3", language) ?? "Sometimes"
      }
      onYesPress={onYesPress}
      onNoButtonPress={onNoPress}
      onNoSurePress={onNoPress}
      headerProgress={Progress.firstStep}
      headerImageSource={require("assets/images/Fork_Image.png")}
    />
  );
}
