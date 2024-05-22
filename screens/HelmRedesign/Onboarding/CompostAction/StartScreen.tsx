import { useRecoilValue } from "recoil";
import { StackNavigationProp } from "@react-navigation/stack";

import { LanguageData } from "services/state";
import Fork from "../Components/Fork";
import { Progress } from "../Components/HeaderComponent";
import { LanguageTranslation } from "utils/LanguageData";
import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = {
  navigation: StackNavigationProp<CompostNavigatorParamList, "Start">;
};

export function Start({ navigation }: Props) {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    navigation.navigate("Yes1");
  };

  const onNoPress = () => {
    navigation.navigate("No1");
  };

  return (
    <Fork
      onBackPress={onBackPress}
      titleText={LanguageTranslation("FORK_HEADER", language)}
      bodyText={LanguageTranslation("FORK_BODY", language)}
      noButtonText={LanguageTranslation("FORK_ANSWER_1", language) ?? "No"}
      yesButtonText={LanguageTranslation("FORK_ANSWER_2", language) ?? "Yes"}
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
