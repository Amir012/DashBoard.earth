import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { CREATE_COMPOST_USER_ACTION } from "modules/Actions";
import { useMutation } from "@apollo/client";
import { useState } from "react";
import { apiClient2 } from "services/api";
import { analyticsService } from "services/analytics";
import ForkNext from "../Components/NextFork";
import { Progress } from "../Components/HeaderComponent";
interface Props {
  route?: any;
}
const NoPlantBasedScreen: React.FC<Props> = ({ route }) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [Loading, setLoading] = useState(false);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    setLoading(true);
    let actionId = route?.params?.id;
    let track_Id = route?.params?.trackId;
    createUserAction(track_Id, actionId);
  };
  const createUserAction = async (trackId: any, actionId: any) => {
    try {
      await createCompostUserAction({
        variables: {
          trackId: trackId,
          userId: loggedInUserId,
          actionId: actionId,
        },
        client: apiClient2,
      });
      analyticsService.track({
        event: "clicked_continue_plantbased_onboarding_screen_2b",
        userId: loggedInUserId,
      });
      navigation.replace("TrackingRoot", {
        screen: "Track",
        params: {
          screen: "TrackingHome",
          params: {
            openActionSheet: true,
          },
        },
      });
    } catch (error) {
      setLoading(false);
    }
  };

  let imageIs = ImageTranslation("PLANTBASED_ONOARDING_IMAGE", language)
    ? { uri: ImageTranslation("PLANTBASED_ONBOARING_IMAGE", language) }
    : require("../../../assets/images/PlantBased2.png");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <ForkNext
        loading={Loading}
        headerImageSource={imageIs}
        bodyText1={LanguageTranslation(
          "PLANTBASED_ONBOARDING_NO_FLOW_BODY",
          language
        )}
        ButtonText={
          LanguageTranslation("PLANTBASED_ONBOARDING_NO_FLOW_CTA", language) ??
          "Continue"
        }
        onBackPress={onBackPress}
        onNextPress={onNextPress}
        headerProgress={Progress.fourthStep}
      />
    </SafeAreaView>
  );
};

export default NoPlantBasedScreen;
