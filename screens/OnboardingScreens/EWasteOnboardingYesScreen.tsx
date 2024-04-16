import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Tracking/components/ForkNext";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId, setEWaste } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";
import { useMutation } from "@apollo/client";
import { CREATE_COMPOST_USER_ACTION, GET_USER_ACTIONS } from "modules/Actions";
import { apiClient2 } from "services/api";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";

interface Props {
  navigation: any;
}

const EWasteOnboardingYesScreen: React.FC<Props> = ({ navigation }) => {
  const getEasteValue = useRecoilValue(setEWaste);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createEWasteUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = async () => {
    analyticsService.track({
      event: "clicked_next_ewaste_LAonboarding",
      userId: loggedInUserId,
    });
    let data = getEasteValue;
    createTrackMembership(data);
  };

  const createTrackMembership = async (data: any) => {
     createUserMembershipForComposttrack({
      variables: {
        trackId: data?.trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    })
      .then((item) => {
          createEWasteUserAction({
          variables: {
            trackId: data?.trackId,
            userId: loggedInUserId,
            actionId: data?.id,
          },
          client: apiClient2,
          refetchQueries: [GET_USER_ACTIONS],
        }).then((res)=>{
          navigation.navigate("EWasteActionScreen",res);
        });
      })
      .catch((error) => {
        alert(JSON?.stringify(error, null, 2));
      });
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        bodyText1={LanguageTranslation(
          "EWASTE_ONBOARDING_YES_BODY_1",
          language
        )}
        bodyText2={LanguageTranslation(
          "EWASTE_ONBOARDING_YES_BODY_2",
          language
        )}
        headerImageSource={require("../../assets/images/EWaste-fork1.png")}
      />
    </SafeAreaView>
  );
};

export default EWasteOnboardingYesScreen;
