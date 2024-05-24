import React from "react";

import { useMutation } from "@apollo/client";
import { useRecoilValue } from "recoil";

import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { LanguageData, LoggedInUserId } from "services/state";
import { apiClient2 } from "services/api";
import { LanguageTranslation } from "utils/LanguageData";
import { analyticsService } from "services/analytics";
import { StackScreenProps } from "@react-navigation/stack";
import { EWasteNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = StackScreenProps<EWasteNavigatorParamList, "EWasteNoOnboarding">;

const EWasteNoOnboarding: React.FC<Props> = ({ route, navigation }) => {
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
    analyticsService.track({
      event: "clicked_next_ewaste_LAonboarding",
      userId: loggedInUserId,
    });
    const { trackId, id } = route.params;

    await createUserAction(trackId, id);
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
        LanguageTranslation("EWASTE_ONBOARDING_NO_CTA", language) || "Continue"
      }
      headerProgress={Progress.fifthStep}
      bodyText1={LanguageTranslation("EWASTE_ONBOARDING_NO_BODY_1", language)}
      bodyText2={LanguageTranslation("EWASTE_ONBOARDING_NO_BODY_2", language)}
      headerImageSource={require("../../../../assets/images/EWaste-fork1.png")}
    />
  );
};

export default EWasteNoOnboarding;
