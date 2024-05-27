import { useState } from "react";

import { useMutation } from "@apollo/client";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";

import { useImpacts } from "context/ImpactProvider";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { CompostNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import ForkLast from "../Components/ForkLast";
import { Progress } from "../Components/HeaderComponent";
import {
  CreateUserActionCompostMutation,
  CreateUserActionCompostMutationVariables,
} from "graphql/__generated__/apiClient2/graphql";

type Props = StackScreenProps<CompostNavigatorParamList, "No3">;

export function No3({ navigation, route }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const { getUserImpacts } = useImpacts();

  const onBackPress = () => {
    navigation.goBack();
  };

  const [createCompostUserAction] = useMutation<
    CreateUserActionCompostMutation,
    CreateUserActionCompostMutationVariables
  >(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });

  const createUserAction = async (trackId: any, actionId: any) => {
    try {
      await createCompostUserAction({
        variables: {
          trackId: trackId,
          userId: loggedInUserId,
          actionId: actionId,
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
    } catch (error) {
      alert(JSON?.stringify(error, null, 2));
    }

    setLoading(false);
    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  const onNavigateNext = () => {
    setLoading(true);
    const { trackId, id } = route.params;

    analyticsService.track({
      event: "compost_no_flow_arrow_3_clicked",
      userId: loggedInUserId,
    });

    createUserAction(trackId, id);
  };

  const onText1Press = (expanded: boolean) => {
    if (expanded) {
      analyticsService.track({
        event: "compost_no_flow_get_started_1_expanded",
        userId: loggedInUserId,
      });
    }
  };

  const onText2Press = (expanded: boolean) => {
    if (expanded) {
      analyticsService.track({
        event: "compost_no_flow_get_started_2_expanded",
        userId: loggedInUserId,
      });
    }
  };

  const onText3Press = (expanded: boolean) => {
    if (expanded) {
      analyticsService.track({
        event: "compost_no_flow_get_started_3_expanded",
        userId: loggedInUserId,
      });
    }
  };

  return (
    <ForkLast
      headerImageSource={require("assets/images/Fork_Image4.png")}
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
      headerProgress={Progress.fifthStep}
      onText1Press={onText1Press}
      onText2Press={onText2Press}
      onText3Press={onText3Press}
      buttonText={
        LanguageTranslation("COMPOST_ONBOARDING_3_CTA", language) || "Continue"
      }
    />
  );
}
