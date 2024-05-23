import { useNavigation } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";

import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";

type Props = StackScreenProps<OHMNavigatorParamList, "OHMOnboarding2">;

const OHMOnbarding2: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_2",
      userId: loggedInUserId,
    });
    navigation.navigate("OHMOnboarding3", route?.params);
  };

  let imageIs = ImageTranslation("OHMCONNECT_ONBOARDING_2_PHOTO", language)
    ? { uri: ImageTranslation("OHMCONNECT_ONBOARDING_2_PHOTO", language) }
    : require("assets/images/Ohm2.png");

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onYesPress}
      buttonText={"Continue"}
      headerProgress={Progress.fourthStep}
      bodyText1={LanguageTranslation("OHMCONNECT_ONBOARDING_2_BODY", language)}
      titleText={LanguageTranslation(
        "OHMCONNECT_ONBOARDING_2_HEADER",
        language
      )}
      headerImageSource={imageIs}
    />
  );
};

export default OHMOnbarding2;
