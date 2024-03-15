import { useNavigation } from "@react-navigation/native";
import Fork from "../../Tracking/components/Fork";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

const PlantBasedOnboarding = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    navigation.navigate("YesPlantBasedScreen");
  };
  const onNoPress = () => {
    navigation.navigate("NoPlantBasedScreen")
  };

  let imageIs = ImageTranslation("PLANTBASED_ONBOARDING_FORK_IMAGE", language)
    && { uri: ImageTranslation("PLANTBASED_ONBOARDING_FORK_IMAGE", language)}
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Fork
        PlantStyle={true}
        headerImageSource={imageIs}
        onBackPress={onBackPress}
        titleText={LanguageTranslation(
          "PLANTBASED_ONBOARDING_FORK_HEADER",
          language
        )}
        bodyText={LanguageTranslation("PLANTBASED_ONBOARDING_FORK_BODY", language)}
        noButtonText={LanguageTranslation(
          "PLANTBASED_ONBOARDING_FORK_YES",
          language
        )}
        yesButtonText={LanguageTranslation(
          "PLANTBASED_ONBOARDING_FORK_NO",
          language
        )}
        onYesPress={onNoPress}
        onNoButtonPress={onYesPress}
      />
    </SafeAreaView>
  );
};

export default PlantBasedOnboarding;
