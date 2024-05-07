import { useNavigation } from "@react-navigation/native";
import OhmOnboarding1 from "../OhmConnected/components/OhmOnboarding1";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { useMutation } from "@apollo/client";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules/Actions";
import useTrackActions from "hooks/useTrackActions";
import { useState } from "react";
import { apiClient2 } from "services/api";
import { analyticsService } from "services/analytics";
interface Props {
  route?: any;
}
const TransitOnBoarding: React.FC<Props> = ({ route }) => {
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
    let actionId=route?.params?.id;
    let track_Id=route?.params?.trackId;
    analyticsService.track({
      event: "clicked_continue_transit_onboarding_screen_1",
      userId: loggedInUserId,
    });
    createUserAction(track_Id,actionId)
  };
  const createUserAction = async (trackId: any, actionId: any) => {
    try {
      await createCompostUserAction({
        variables: {
          trackId: trackId,
          userId: loggedInUserId,
          actionId: actionId,
        },
        client:apiClient2
      }).then((res)=>{
        navigation.replace("TrackingRoot", {
          screen: "Track",
          params: {
            screen: "TrackingHome",
            params: {
              openActionSheet: true,
            },
          },
        })
      }).catch((error)=>{
        alert(JSON?.stringify(error,null,2))
      });
    } catch (error) {
      alert(JSON?.stringify(error,null,2))
      setLoading(false);
    }
  };

  let imageIs = ImageTranslation("TRANSIT_ONBORDING_IMAGE", language)
    ? { uri: ImageTranslation("TRANSIT_ONBORADING_IMAGE", language) }
    : require("../../assets/images/Transit.png");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <OhmOnboarding1
        Loading={Loading}
        imageIs={imageIs}
        bodyText={LanguageTranslation("TRANSIT_ONBOARDING_BODY", language)}
        continueText={LanguageTranslation("TRANSIT_ONBOARDING_CTA", language)}
        titleText={LanguageTranslation("TRANSIT_ONBOARDING_HEADER", language)}
        language={language}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default TransitOnBoarding;
