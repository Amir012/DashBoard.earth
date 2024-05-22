import { useState } from "react";

import { useLazyQuery, useMutation } from "@apollo/client";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue, useSetRecoilState } from "recoil";

import { useImpacts } from "context/ImpactProvider";
import {
  CREATE_COMPOST_USER_ACTION,
  GET_COMPOST_ACTION_COMPLETEION_COUNT,
} from "modules2/Actions";
import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import {
  compostTrackExist,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";

type Props = StackScreenProps<CompostNavigatorParamList, "Yes2">;

export function Yes2({ navigation, route }: Props) {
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
    try {
      await createCompostUserAction({
        variables: {
          trackId,
          userId: loggedInUserId,
          actionId,
        },
        client: apiClient2,
      });

      if (loggedInUserId) {
        analyticsService.setCioUserProfile(loggedInUserId, {
          enrolled_in_MVP: true,
          email: loggedInUserEmail,
        });
      }

      analyticsService.setMixpanelUserProfile({
        enrolled_in_MVP: true,
        $email: loggedInUserEmail,
      });

      getUserImpacts();
      getCompostCount();
      setCompostTrack(true);
      setLoading(false);
    } catch (error) {
      alert(JSON?.stringify(error, null, 2));
      setLoading(false);
    }

    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  const onNavigateNext = async () => {
    analyticsService.track({
      event: "MVP_yes_flow_arrow_2_clicked",
      userId: loggedInUserId,
    });
    const { trackId, id } = route.params;
    setLoading(true);
    createUserAction(trackId, id);
  };

  return (
    <ForkNext
      loading={loading}
      onBackPress={onBackPress}
      onNextPress={onNavigateNext}
      bodyText1={LanguageTranslation("ONBOARDING_YES_2_BODY_P1", language)}
      bodyText2={LanguageTranslation("ONBOARDING_YES_2_BODY_P2", language)}
      headerImageSource={require("assets/images/Fork_Image3.png")}
      buttonText={LanguageTranslation("", language) || "Continue"}
      headerProgress={Progress.thirdStep}
    />
  );
}
