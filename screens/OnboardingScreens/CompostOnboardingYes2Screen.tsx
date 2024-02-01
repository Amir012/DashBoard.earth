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
  trackingState,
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
import { CREATE_COMPOST_USER_ACTION, GET_COMPOST_ACTION_COMPLETEION_COUNT, GET_COMPOST_TRACK_LIST } from "modules/Actions";
import {
  GET_USER_ACTION_WEEK_IMPACT,
} from "modules/Objects";
import { useState } from "react";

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
  const trackingStateData = useRecoilValue(trackingState);
  const [loading, setLoading] = useState(false);

  const [createUserMembershipForComposttrack] = useMutation(ADD_USER_TO_PROGRAM);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);

  const onBackPress = () => {
    navigation.goBack();
  };

  const createUserAction = async (trackId: any, actionId: any) => {
    await createCompostUserAction({
      variables: {
        trackId: trackId,
        userId: loggedInUserId,
        actionId: actionId,
      },
      refetchQueries: [
        GET_COMPOST_ACTION_COMPLETEION_COUNT,
        GET_COMPOST_TRACK_LIST,
        GET_USER_ACTION_WEEK_IMPACT,
      ],
    });

    setCompostTrack(true);
    setLoading(false);
    navigation.replace("CompostRoot", {
      screen: "Track",
    });
  }

  const onNavigateNext = async () => {
    analyticsService.track({
      event: "MVP_yes_flow_arrow_2_clicked",
      userId: loggedInUserId,
    });

    if (compostTrack?.tracks?.nodes?.length > 0) {
      setLoading(true);
      if (trackingStateData?.mvpTrackExists) {
        createUserAction(trackingStateData?.mvpTrackId, trackingStateData?.mvpCompostAction?.actionId);
      } else {
        createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
      }
    } else {
      navigation.navigate("BetaSocialSignUp");
    }
  };

  const createTrackMembership = async (trackId: any) => {
    await storageService.setCompostMVP("true");
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((item) => {
      analyticsService.setMixpanelUserProfile({
        enrolled_in_MVP: true,
      });
      if (loggedInUserId) {
        setFirebaseVersionAndUserProfile(loggedInUserId, secondExperiment);
        analyticsService.setCioUserProfile(loggedInUserId, {
          enrolled_in_MVP: true,
          email: loggedInUserEmail,
        });
        analyticsService.track({
          event: "enrolled_in_MVP",
          userId: loggedInUserId,
        });
      }

      const compostAction =
        item?.data?.createUserTrack?.userTrack?.track?.trackActions?.nodes?.find(
          (item: any) => item?.dataTags?.includes("compost-mvp")
        );
      createUserAction(item?.data?.createUserTrack?.userTrack?.track?.id, compostAction?.action?.id);
    });

    requestShowTooltip(TooltipStep.COMPOST_ONBOARDING);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        loading={loading}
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
