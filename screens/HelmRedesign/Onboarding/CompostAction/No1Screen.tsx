import { useRecoilValue } from "recoil";
import { StackNavigationProp } from "@react-navigation/stack";

import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Components/NextFork";
import { Progress } from "../Components/HeaderComponent";
import { LanguageData, LoggedInUserId } from "services/state";
import { analyticsService } from "services/analytics";
import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = {
  navigation: StackNavigationProp<CompostNavigatorParamList, "No1">;
};

export function No1({ navigation }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "compost_no_flow_arrow_1_clicked",
      userId: loggedInUserId,
    });
    navigation.navigate("No2");
  };

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onNavigateNext}
      buttonText={
        LanguageTranslation("COMPOST_ONBOARDING_1_CTA", language) || "Continue"
      }
      titleText={LanguageTranslation("ONBOARDING_NO_1_HEADER", language)}
      bodyText1={LanguageTranslation("ONBOARDING_NO_1_BODY", language)}
      headerImageSource={require("assets/images/Fork_Image5.png")}
      headerProgress={Progress.secondStep}
    />
  );
}
