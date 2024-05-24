import React from "react";

import { useMutation } from "@apollo/client";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";

import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { EWasteNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";

type Props = StackScreenProps<EWasteNavigatorParamList, "EWasteYesOnboarding">;

const EWasteYesOnboarding: React.FC<Props> = ({ route, navigation }) => {
  const [loading, setLoading] = React.useState(false);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = async () => {
    const { trackId, id } = route.params;
    setLoading(true);

    await createUserAction(trackId, id);
  };

  const createUserAction = async (trackId: any, actionId: any) => {
    analyticsService.track({
      event: "clicked_next_ewaste_LAonboarding",
      userId: loggedInUserId,
    });
    try {
      await createCompostUserAction({
        variables: {
          trackId,
          userId: loggedInUserId,
          actionId,
        },
        client: apiClient2,
      });
    } catch (error) {
      alert(JSON?.stringify(error, null, 2));
    }

    setLoading(false);
    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  return (
    <ForkNext
      loading={loading}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      buttonText={
        LanguageTranslation("EWASTE_ONBOARDING_YES_CTA", language) || "Continue"
      }
      headerProgress={Progress.fourthStep}
      bodyText1={LanguageTranslation("EWASTE_ONBOARDING_YES_BODY_1", language)}
      bodyText2={LanguageTranslation("EWASTE_ONBOARDING_YES_BODY_2", language)}
      headerImageSource={require("assets/images/EWaste-fork1.png")}
    />
  );
};

export default EWasteYesOnboarding;
