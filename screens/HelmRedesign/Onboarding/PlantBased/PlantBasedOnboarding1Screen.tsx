import { useNavigation } from "@react-navigation/native";
import Fork from "../Components/Fork";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import useScreenHeight from "components/UserscreenHeight";
import { analyticsService } from "services/analytics";
import { Progress } from "../Components/HeaderComponent";
interface Props {
  route: any;
}
const PlantBasedOnboarding: React.FC<Props> = ({route}) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const IsVegrationAnalytic=(value:string)=>{
    analyticsService.setCioUserProfile(loggedInUserId, {
      is_vegetarian: value,
    });
    analyticsService.setMixpanelUserProfile({
      is_vegetarian: value,
    });
  }
  const onYesPress = () => {
    IsVegrationAnalytic("yes")
    navigation.navigate("YesPlantBasedScreen",route?.params);
  };
  const onNoPress = () => {
    IsVegrationAnalytic("no")
    navigation.navigate("NoPlantBasedScreen",route?.params)
  };
  const isScreenHeightLessThan700 = useScreenHeight();
    let imageIs = ImageTranslation("PLANTBASED_ONBOADING_FORK_IMAGE", language)
    ? { uri: ImageTranslation("PLANTBASED_ONBOADING_FORK_IMAGE", language) }
    : require("../../../assets/images/PlantBased1.png");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <Fork
        PlantStyle={true}
        ImageStyle={isScreenHeightLessThan700&&true}
        headerProgress={Progress.firstStep}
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
