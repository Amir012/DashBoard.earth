import { useState } from "react";

import { useRecoilValue } from "recoil";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@apollo/client";

import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { apiClient2 } from "services/api";
import { analyticsService } from "services/analytics";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";

interface Props {
  route?: any;
}

const YesPlantBasedScreen: React.FC<Props> = ({ route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });
  const [Loading, setLoading] = useState(false);
  const navigation = useNavigation<any>();
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    setLoading(true);
    let actionId = route?.params?.id;
    let track_Id = route?.params?.trackId;
    createUserAction(track_Id, actionId);
  };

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

      analyticsService.track({
        event: "clicked_continue_plantbased_onboarding_screen_2a",
        userId: loggedInUserId,
      });

      const rootNavigation = navigation.getParent();
      rootNavigation?.navigate("BottomNavigation");
    } catch (error) {
      setLoading(false);
    }
  };

  let imageIs = ImageTranslation("PLANTBASED_ONOARDING_IMAGE", language)
    ? { uri: ImageTranslation("PLANTBASED_ONBOARING_IMAGE", language) }
    : require("assets/images/PlantBased2.png");

  return (
    <ForkNext
      loading={Loading}
      bodyText1={LanguageTranslation(
        "PLANTBASED_ONBOARDING_YES_FLOW_BODY",
        language
      )}
      buttonText={
        LanguageTranslation("PLANTBASED_ONBOARDING_YESFLOW_CTA", language) ??
        "Continue"
      }
      titleText={LanguageTranslation(
        "PLANTBASED_ONBOARDING_YES_FLOW_HEADER",
        language
      )}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      headerImageSource={imageIs}
      headerProgress={Progress.fourthStep}
    />
  );
};

export default YesPlantBasedScreen;
