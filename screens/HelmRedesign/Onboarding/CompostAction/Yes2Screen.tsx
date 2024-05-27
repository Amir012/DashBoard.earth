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
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";

type Props = StackScreenProps<CompostNavigatorParamList, "Yes2">;

export function Yes2({ navigation, route }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const { getUserImpacts } = useImpacts();

  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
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
    } catch (error) {
      alert(JSON?.stringify(error, null, 2));
    }

    setLoading(false);
    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  const onNavigateNext = async () => {
    setLoading(true);

    analyticsService.track({
      event: "compost_yes_flow_arrow_2_clicked",
      userId: loggedInUserId,
    });

    const { trackId, id } = route.params;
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
      buttonText={
        LanguageTranslation("COMPOST_ONBOARDING_2_CTA", language) || "Continue"
      }
      headerProgress={Progress.thirdStep}
    />
  );
}
