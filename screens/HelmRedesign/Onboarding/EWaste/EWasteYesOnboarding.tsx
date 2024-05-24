import React from "react";

import { useMutation } from "@apollo/client";
import { useNavigation } from "@react-navigation/native";
import { useRecoilValue } from "recoil";

import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";
import { LanguageTranslation } from "utils/LanguageData";
import { analyticsService } from "services/analytics";

interface Props {
  route: any;
}

const EWasteYesOnbarding: React.FC<Props> = ({ route }) => {
  const [loading, setLoading] = React.useState(false);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();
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
      buttonText={LanguageTranslation("EWASTE_ONBOARDING_YES_CTA", language) || "Continue"}
      headerProgress={Progress.fourthStep}
      bodyText1={LanguageTranslation("EWASTE_ONBOARDING_YES_BODY_1", language)}
      bodyText2={LanguageTranslation("EWASTE_ONBOARDING_YES_BODY_2", language)}
      headerImageSource={require("assets/images/EWaste-fork1.png")}
    />
  );
};

export default EWasteYesOnbarding;
