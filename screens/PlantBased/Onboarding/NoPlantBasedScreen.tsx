import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import YesPlantBasedScreen from "../Component/PlantOnBoarding";
import { CREATE_COMPOST_USER_ACTION } from "modules/Actions";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { useMutation } from "@apollo/client";
interface Props{
  route?:any;
}
const NoPlantBasedScreen : React.FC<Props> =({route}) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    createTrackMembership(route?.params?.trackId)
  };
  const createUserAction = async (trackId: any, actionId: any) => {
    await createCompostUserAction({
      variables: {
        trackId: trackId,
        userId: loggedInUserId,
        actionId: actionId,
      },
    });
  };
  const createTrackMembership = async (trackId: any) => {
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((item) => {
      
      const compostAction =
        item?.data?.createUserTrack?.userTrack?.track?.trackActions?.nodes?.find(
          (item: any) => item?.dataTags?.includes("plant-based-meals")
        );
      createUserAction(
        item?.data?.createUserTrack?.userTrack?.track?.id,
        compostAction?.action?.id
      );
    });
    navigation.replace("TrackingRoot", {
      screen: "Track",
    });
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
