import { useRecoilValue } from "recoil";
import { useNavigation } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";

import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";

type Props = StackScreenProps<OHMNavigatorParamList, "OHMOnboarding1">;

const OHMOnbarding1: React.FC<Props> = ({ route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_1",
      userId: loggedInUserId,
    });
    navigation.navigate("OHMOnboarding2", route?.params);
  };

  let imageIs = ImageTranslation("OHMCONNECT_ONBOARDING_1_PHOTO", language)
    ? { uri: ImageTranslation("OHMCONNECT_ONBOARDING_1_PHOTO", language) }
    : require("assets/images/Ohm1.png");

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onYesPress}
      buttonText={"Continue"}
      headerProgress={Progress.firstStep}
      bodyText1={LanguageTranslation("OHMCONNECT_ONBOARDING_1_BODY", language)}
      titleText={LanguageTranslation(
        "OHMCONNECT_ONBOARDING_1_HEADER",
        language
      )}
      headerImageSource={imageIs}
    />
  );
};

export default OHMOnbarding1;
