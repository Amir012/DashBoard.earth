import { useLazyQuery, useMutation } from "@apollo/client";
import ForkNext from "../Tracking/components/ForkNext";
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

const CompostOnboardingYes2Screen: React.FC<Props> = ({ navigation }) => {
  const secondExperiment = remoteConfigService.getString("Varients");
  const CompostData = useRecoilValue(CompostRecoilData);
  const language = useRecoilValue(LanguageData);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const { getUserImpacts } = useImpacts();
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [getCompostCount] = useLazyQuery(GET_COMPOST_ACTION_COMPLETEION_COUNT, {
    client: apiClient2,
    fetchPolicy: "no-cache",
  });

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

  const onNavigateNext = async () => {
    analyticsService.track({
      event: "MVP_yes_flow_arrow_2_clicked",
      userId: loggedInUserId,
    });
    let CompostTrackID = CompostData?.trackId;
    let ActionId = CompostData?.id;
    setLoading(true);
    createUserAction(CompostTrackID, ActionId);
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
