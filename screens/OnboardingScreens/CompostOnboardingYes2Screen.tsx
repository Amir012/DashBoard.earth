import { useMutation } from "@apollo/client";
import ForkNext from "../Compost/Component/ForkNext";
import { Progress } from "../Compost/Component/HeaderComponent";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  compostTrackData,
  compostTrackExist,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { storageService } from "services/storage";
import { analyticsService } from "services/analytics";
import { LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { remoteConfigService } from "services/remoteConfig";
import setFirebaseVersionAndUserProfile from "./components/FirebaseTesting";
import { useUserSettings } from "context/UserProvider";
import { TooltipStep } from "components/CompostActionTooltip";

interface Props {
  navigation: any;
}

const CompostOnboardingYes2Screen: React.FC<Props> = ({ navigation }) => {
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
      event: "MVP_yes_flow_arrow_2_clicked",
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
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        bodyText1={LanguageTranslation("ONBOARDING_YES_2_BODY_P1", language)}
        bodyText2={LanguageTranslation("ONBOARDING_YES_2_BODY_P2", language)}
        headerImageSource={require("../../assets/images/Fork_Image3.png")}
        headerProgress={Progress.thirdStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingYes2Screen;
