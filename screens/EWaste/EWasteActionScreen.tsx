import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import {
  LanguageData,
  LoggedInUserId,
} from "services/state";
import { useNavigation } from "@react-navigation/native";
import EWasteSteps from "./components/EWasteSteps";
import { useRecoilValue } from "recoil";
import { Platform } from "react-native";
import { analyticsService } from "services/analytics";
interface Props {
  route: any;
}

const EWasteActionScreen = ({ route }: Props) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();

  const handleNavigation = async () => {
    navigation.navigate("ImageUploadScreen", {
      userAction: route?.params?.data?.upsertUserActionAndActionItem,
    });
  };
  const openFullScreenMap = () => {
    analyticsService.track({
      event: "clicked_map_ewaste",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteMapScreen");
  };

  const handleLinkPress = (url: string) => {
    let link = "";
    analyticsService.track({
      event: "clicked_faq_ewaste",
      userId: loggedInUserId,
    });

    if (!url) {
      link = "http://" + "www.dashboard.earth/ewaste-faq";
    } else if (
      typeof url === "string" &&
      !url.startsWith("http://") &&
      !url.startsWith("https://")
    ) {
      link = "http://" + url;
    }

    navigation.navigate("WebViewEWaste", { url: link });
  };
  return (
    <EWasteSteps
      headerstyle={{ marginTop: Platform.OS === "ios" ? "15%" : "13%" }}
      onBackPress={() => {
          navigation.replace("TrackingRoot", {
            screen: "Track",
            params: {
              screen: "TrackingHome",
              params: {
                openActionSheet: true,
              },
            },
          });
      }}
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
      OnLinkPress={handleLinkPress}
    />
  );
};

export default EWasteActionScreen;
