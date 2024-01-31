import ForkNext from "../Compost/Component/ForkNext";
import { Progress } from "../Compost/Component/HeaderComponent";
import { storageService } from "services/storage";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  compostTrackData,
  compostTrackExist,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { analyticsService } from "services/analytics";
import { LanguageTranslation } from "utils/LanguageData";
import { useMutation } from "@apollo/client";
import ForkLast from "screens/Compost/Component/ForkLast";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { remoteConfigService } from "services/remoteConfig";
import setFirebaseVersionAndUserProfile from "./components/FirebaseTesting";
import { TooltipStep } from "components/CompostActionTooltip";
import { useUserSettings } from "context/UserProvider";

interface Props {
  navigation: any;
}

const CompostOnboardingNo3Screen: React.FC<Props> = ({ navigation }) => {
  const secondExperiment = remoteConfigService.getString("Varients");
  const language = useRecoilValue(LanguageData);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const compostTrack = useRecoilValue(compostTrackData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { requestShowTooltip } = useUserSettings();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "MVP_no_flow_arrow_3_clicked",
      userId: loggedInUserId,
    });

    if (compostTrack?.tracks?.nodes?.length > 0) {
      createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
    } else {
      navigation.navigate("BetaSocialSignUp");
    }
  };

  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);

  const createTrackMembership = async (trackId: any) => {
    await storageService.setCompostMVP("true");
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then(() => {
      analyticsService.setMixpanelUserProfile({
        enrolled_in_MVP: true,
      });
      if (loggedInUserId) {
        setFirebaseVersionAndUserProfile(loggedInUserId,secondExperiment);
        analyticsService.setCioUserProfile(loggedInUserId, {
          enrolled_in_MVP: true,
          email: loggedInUserEmail,
        });
        analyticsService.track({
          event: "enrolled_in_MVP",
          userId: loggedInUserId,
        });
      }

      setCompostTrack(true);
      navigation.replace("CompostRoot", {
        screen: "Track",
      });
    });

    requestShowTooltip(TooltipStep.COMPOST_ONBOARDING);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkLast
        headerImageSource={require("../../assets/images/Fork_Image4.png")}
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        headerText1={LanguageTranslation("ONBOARDING_NO_3_HEADER", language)}
        list1Text={LanguageTranslation("ONBOARDING_NO_3_LIST_1", language)}
        list2Text={LanguageTranslation("ONBOARDING_NO_3_LIST_2", language)}
        list3Text={LanguageTranslation("ONBOARDING_NO_3_LIST_3", language)}
        answerText1={LanguageTranslation("ONBOARDING_NO_3_ANSWER_1", language)}
        answerText2={LanguageTranslation("ONBOARDING_NO_3_ANSWER_2", language)}
        answer3Text={LanguageTranslation("ONBOARDING_NO_3_ANSWER_3", language)}
        headerProgress={Progress.fourthStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingNo3Screen;
function requestShowTooltip(COMPOST_ONBOARDING: TooltipStep) {
  throw new Error("Function not implemented.");
}

