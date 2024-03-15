import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "../../../services/analytics";
import YesPlantBasedScreen from "../Component/PlantOnBoarding";
const NoPlantBasedScreen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_2",
      userId: loggedInUserId,
    });
    navigation.navigate("OhmOnboarding3Screen");
  };
  let imageIs = ImageTranslation("PLANTBASED_ONBOARDING_IMAGE", language)
  && { uri: ImageTranslation("PLANTBASED_ONBOARDING_IMAGE", language) }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <YesPlantBasedScreen
        image={imageIs}
        bodyText={LanguageTranslation("PLANTBASED_ONBOARDING_NO_FLOW_BODY", language)}
        continueText={LanguageTranslation("OHMCONNECT_ONBOARDING_1_CTA", language) ?? "Continue"}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default NoPlantBasedScreen;
