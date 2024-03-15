import { useNavigation } from "@react-navigation/native";
import OhmOnboarding1 from "../OhmConnected/components/OhmOnboarding1";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

const TransitOnBoarding = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    navigation.navigate("OhmOnboarding2Screen");
  };
  let imageIs = ImageTranslation("TRANSIT_ONBORADING_IMAGE", language)
  && { uri: ImageTranslation("TRANSIT_ONBORADING_IMAGE", language) }
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
    >
      <OhmOnboarding1
        imageIs = {imageIs}
        bodyText={LanguageTranslation("TRANSIT_ONBOARDING_BODY", language)}
        continueText={LanguageTranslation("TRANSIT_ONBORADING_CTA", language)}
        titleText={LanguageTranslation("TRANSIT_ONBORADING_HEADER", language)}
        language={language}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default TransitOnBoarding;
