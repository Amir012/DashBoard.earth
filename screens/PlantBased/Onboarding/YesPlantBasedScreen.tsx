import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import YesPlantBased from "../Component/PlantOnBoarding";
const YesPlantBasedScreen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    navigation.navigate("Track");
  };
  let imageIs = ImageTranslation("PLANTBASED_ONBOARDING_IMAGE", language)
    && { uri: ImageTranslation("PLANTBASED_ONBOARDING_IMAGE", language) }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <YesPlantBased
        image={imageIs}
        bodyText={
          LanguageTranslation("PLANTBASED_ONBOARDING_YES_FLOW_BODY", language)
        }
        continueText={
          LanguageTranslation("PLANTBASED_ONBOARDING_YESFLOW_CTA", language) ??
          "Continue"
        }
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default YesPlantBasedScreen;
