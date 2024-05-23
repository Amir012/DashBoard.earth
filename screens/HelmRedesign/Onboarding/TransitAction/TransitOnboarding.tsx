import React from "react";

import { useMutation } from "@apollo/client";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";

import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { TransitNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Components/NextFork";

type Props = StackScreenProps<TransitNavigatorParamList, "Onboarding">;

export function TransitOnBoarding({ route, navigation }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });
  const [loading, setLoading] = React.useState(false);

  const onBackPress = React.useCallback(() => {
    navigation.goBack();
  }, []);

  const onNextPress = React.useCallback(async () => {
    setLoading(true);
    const { trackId, id } = route.params;

    analyticsService.track({
      event: "clicked_continue_transit_onboarding_screen_1",
      userId: loggedInUserId,
    });

    await createUserAction(trackId, id);
    setLoading(false);
  }, [route.params]);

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
      setLoading(false);
    }

    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  let imageIs = ImageTranslation("TRANSIT_ONBORDING_IMAGE", language)
    ? { uri: ImageTranslation("TRANSIT_ONBORADING_IMAGE", language) }
    : require("assets/images/Transit.png");

  return (
    <ForkNext
      loading={loading}
      headerImageSource={imageIs}
      bodyText1={LanguageTranslation("TRANSIT_ONBOARDING_BODY", language)}
      buttonText={
        LanguageTranslation("TRANSIT_ONBORADING_CTA", language) ?? "Continue"
      }
      titleText={LanguageTranslation("TRANSIT_ONBOARDING_HEADER", language)}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
    />
  );
}
