import { useNavigation } from "@react-navigation/native";
import OhmOnboarding1 from "../components/OhmOnboarding1";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "../../../services/analytics";

const OhmOnboarding1Screen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_1",
      userId: loggedInUserId,
    });
    navigation.navigate("OhmOnboarding2Screen");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
    >
      <OhmOnboarding1
        imageIs = {require("../../../assets/images/Ohm3.png")}
        bodyText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_1_BODY", language) ??
          "OhmConnect is a free service that rewards you for saving energy when it matters most to the grid and the environment."
        }
        continueText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_1_CTA", language) ??
          "Continue"
        }
        titleText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_1_HEADER", language) ??
          "Let’s get started."
        }
        language={language}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default OhmOnboarding1Screen;
