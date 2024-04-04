import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import YesPlantBased from "../Component/PlantOnBoarding";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { useMutation } from "@apollo/client";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules/Actions";
import { useState } from "react";
interface Props{
  route?:any;
}
const YesPlantBasedScreen: React.FC<Props> =({route}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [Loading,setLoading]=useState(false)
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);
  const navigation = useNavigation<any>();
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    setLoading(true);
    createTrackMembership(route?.params?.trackId)
  };
  const createUserAction = async (trackId: any, actionId: any) => {
    try
    {
      const result = await createCompostUserAction({
        variables: {
          trackId: trackId,
          userId: loggedInUserId,
          actionId: actionId,
        },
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
    }
    catch(error) {
      setLoading(false)
    }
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
   
  };

    let imageIs = ImageTranslation("PLANTBASED_ONOARDING_IMAGE", language)
    ? { uri: ImageTranslation("PLANTBASED_ONBOARING_IMAGE", language) }
    : require("../../../assets/images/PlantBased2.png");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <YesPlantBased
      Loading={Loading}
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
