import React from "react";

import { useRecoilValue } from "recoil";
import { StackScreenProps } from "@react-navigation/stack";

import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import EWasteSteps from "./components/EWasteSteps";
import { analyticsService } from "services/analytics";
import { EWasteNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = StackScreenProps<EWasteNavigatorParamList, "EWasteActionScreen">;

export function EWasteActionScreen({ route, navigation }: Props) {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const handleNavigation = async () => {
    navigation.navigate("EWasteImageUploadScreen", {
      userActionItemId: route.params.userActionItemId,
    });
  };

  const onBackPress = () => {
    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  const openFullScreenMap = () => {
    analyticsService.track({
      event: "clicked_map_ewaste",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteMapScreen");
  };

  const handleLinkPress = () => {
    analyticsService.track({
      event: "clicked_faq_ewaste",
      userId: loggedInUserId,
    });

    navigation.navigate("EWasteWebViewScreen");
    return true;
  };

  return (
    <EWasteSteps
      onBackPress={onBackPress}
      headerText={LanguageTranslation("EWASTE_HEADER", language)}
      step1Title={LanguageTranslation("EWASTE_STEP_1", language)}
      step1HeaderTitle={LanguageTranslation("EWASTE_STEP_1_HEADER", language)}
      step1Body={LanguageTranslation("EWASTE_STEP_1_BODY", language)}
      mapHeading={LanguageTranslation("EWASTE_GET_DIRECTIONS", language)}
      urlheading={LanguageTranslation("EWASTE_STEP_1_INFO", language)}
      step2Title={LanguageTranslation("EWASTE_STEP_2", language)}
      step2HeaderTitle={LanguageTranslation("EWASTE_STEP_2_HEADER", language)}
      step3Title={LanguageTranslation("EWASTE_STEP_3", language)}
      step3HeaderTitle={LanguageTranslation("EWASTE_STEP_3_HEADER", language)}
      buttonText={LanguageTranslation("EWASTE_CTA", language)}
      ButtonOnpress={handleNavigation}
      OnMapPress={openFullScreenMap}
      onLinkPress={handleLinkPress}
    />
  );
}
