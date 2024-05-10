import { Progress } from "../Tracking/components/HeaderComponent";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  CompostRecoilData,
  compostTrackExist,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { analyticsService } from "services/analytics";
import { LanguageTranslation } from "utils/LanguageData";
import { useLazyQuery, useMutation } from "@apollo/client";
import ForkLast from "screens/Tracking/components/ForkLast";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { remoteConfigService } from "services/remoteConfig";
import setFirebaseVersionAndUserProfile from "./components/FirebaseTesting";
import {
  CREATE_COMPOST_USER_ACTION,
  GET_COMPOST_ACTION_COMPLETEION_COUNT,
} from "modules2/Actions";
import { useState } from "react";
import { apiClient2 } from "services/api";
import { useImpacts } from "context/ImpactProvider";

interface Props {
  navigation: any;
}

const CompostOnboardingNo3Screen: React.FC<Props> = ({ navigation }) => {
  const secondExperiment = remoteConfigService.getString("Varients");
  const language = useRecoilValue(LanguageData);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const CompostData = useRecoilValue(CompostRecoilData);
  const { getUserImpacts } = useImpacts();
  const onBackPress = () => {
    navigation.goBack();
  };

  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [getCompostCount] = useLazyQuery(GET_COMPOST_ACTION_COMPLETEION_COUNT, {
    client: apiClient2,
    fetchPolicy: "no-cache",
  });

  const createUserAction = async (trackId: any, actionId: any) => {
    await createCompostUserAction({
      variables: {
        trackId: trackId,
        userId: loggedInUserId,
        actionId: actionId,
      },
      client: apiClient2,
    });
    if (loggedInUserId) {
      setFirebaseVersionAndUserProfile(loggedInUserId, secondExperiment);
      analyticsService.track({
        event: "enrolled_in_MVP",
        userId: loggedInUserId,
      });
    }
    analyticsService.setCioUserProfile(loggedInUserId, {
      enrolled_in_MVP: true,
      email: loggedInUserEmail,
    });
    analyticsService.setMixpanelUserProfile({
      enrolled_in_MVP: true,
      $email: loggedInUserEmail,
    });

    getUserImpacts();
    getCompostCount();
    setCompostTrack(true);
    setLoading(false);
    navigation.replace("TrackingRoot", {
      screen: "Track",
      params: {
        screen: "TrackingHome",
        params: {
          openActionSheet: true,
        },
      },
    });
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "MVP_no_flow_arrow_3_clicked",
      userId: loggedInUserId,
    });
    let CompostTrackID = CompostData?.trackId;
    let ActionId = CompostData?.id;
    setLoading(true);
    createUserAction(CompostTrackID, ActionId);
  };

  const onText1Press = (expanded: boolean) => {
    if (expanded) {
      analyticsService.track({
        event: "MVP_no_flow_get_started_1_expanded",
        userId: loggedInUserId,
      });
    }
  };

  const onText2Press = (expanded: boolean) => {
    if (expanded) {
      analyticsService.track({
        event: "MVP_no_flow_get_started_2_expanded",
        userId: loggedInUserId,
      });
    }
  };

  const onText3Press = (expanded: boolean) => {
    if (expanded) {
      analyticsService.track({
        event: "MVP_no_flow_get_started_3_expanded",
        userId: loggedInUserId,
      });
    }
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
        loading={loading}
        headerText1={LanguageTranslation("ONBOARDING_NO_3_HEADER", language)}
        list1Text={LanguageTranslation("ONBOARDING_NO_3_LIST_1", language)}
        list2Text={LanguageTranslation("ONBOARDING_NO_3_LIST_2", language)}
        list3Text={LanguageTranslation("ONBOARDING_NO_3_LIST_3", language)}
        answerText1={LanguageTranslation("ONBOARDING_NO_3_ANSWER_1", language)}
        answerText2={LanguageTranslation("ONBOARDING_NO_3_ANSWER_2", language)}
        answer3Text={LanguageTranslation("ONBOARDING_NO_3_ANSWER_3", language)}
        headerProgress={Progress.fourthStep}
        onText1Press={onText1Press}
        onText2Press={onText2Press}
        onText3Press={onText3Press}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingNo3Screen;
