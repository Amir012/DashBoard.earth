import React from "react";

import { useMutation } from "@apollo/client";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";

import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";
import {
  CreateUserActionCompostMutation,
  CreateUserActionCompostMutationVariables,
} from "graphql/__generated__/apiClient2/graphql";

type Props = StackScreenProps<OHMNavigatorParamList, "OHMOnboarding3">;

const OHMOnbarding3: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation<
    CreateUserActionCompostMutation,
    CreateUserActionCompostMutationVariables
  >(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });

  const [loading, setLoading] = React.useState(false);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = React.useCallback(async () => {
    setLoading(true);

    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_3",
      userId: loggedInUserId,
    });

    const { trackId, id } = route.params;
    createUserAction(trackId, id);
  }, [route.params]);

  const createUserAction = async (trackId: any, actionId: any) => {
    try {
      const { data } = await createCompostUserAction({
        variables: {
          trackId,
          userId: loggedInUserId,
          actionId,
        },
        client: apiClient2,
      });

      if (!data?.upsertUserActionAndActionItem?.userActionItems?.[0]?.id) {
        throw new Error("Failed to create user action");
      }

      navigation.navigate("OHMActionScreen", {
        userActionItemId:
          data.upsertUserActionAndActionItem.userActionItems[0].id,
      });
    } catch (error) {
      alert(JSON?.stringify(error, null, 2));
      setLoading(false);
    }

    setLoading(false);
  };

  let imageIs = ImageTranslation("OHMCONNECT_ONBOARDING_3_PHOTO", language)
    ? { uri: ImageTranslation("OHMCONNECT_ONBOARDING_3_PHOTO", language) }
    : require("assets/images/Ohm3.png");

  return (
    <ForkNext
      loading={loading}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      buttonText="Continue"
      headerProgress={Progress.fifthStep}
      bodyText1={LanguageTranslation("OHMCONNECT_ONBOARDING_3_BODY", language)}
      titleText={LanguageTranslation(
        "OHMCONNECT_ONBOARDING_3_HEADER",
        language
      )}
      headerImageSource={imageIs}
    />
  );
};
export default OHMOnbarding3;
