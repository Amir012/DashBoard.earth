import { StackNavigationProp } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";

import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";

type Props = {
  navigation: StackNavigationProp<CompostNavigatorParamList, "No2">;
};

export function No2({ navigation }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "compost_no_flow_arrow_2_clicked",
      userId: loggedInUserId,
    });
    navigation.navigate("No3", {});
  };

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onNavigateNext}
      buttonText={
        LanguageTranslation("COMPOST_ONBOARDING_2_CTA", language) || "Continue"
      }
      bodyText1={LanguageTranslation("ONBOARDING_NO_BODY_1", language)}
      bodyText2={LanguageTranslation("ONBOARDING_NO_BODY_2", language)}
      headerImageSource={require("assets/images/Fork_Image3.png")}
      headerProgress={Progress.fourthStep}
    />
  );
}
