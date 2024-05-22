import { useRecoilValue } from "recoil";
import { StackNavigationProp } from "@react-navigation/stack";

import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Components/NextFork";
import { Progress } from "../Components/HeaderComponent";
import { LanguageData } from "services/state";
import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = {
  navigation: StackNavigationProp<CompostNavigatorParamList, "Yes1">;
};

export function Yes1({ navigation }: Props) {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    navigation.navigate("Yes2", {});
  };

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      titleText={LanguageTranslation("ONBOARDING_YES_1_HEADER", language)}
      bodyText1={LanguageTranslation("ONBOARDING_YES_1_BODY", language)}
      headerImageSource={require("assets/images/Fork_Image5.png")}
      buttonText={LanguageTranslation("", language) || "Continue"}
      headerProgress={Progress.secondStep}
    />
  );
}
