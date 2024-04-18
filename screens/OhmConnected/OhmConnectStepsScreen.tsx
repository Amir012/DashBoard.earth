import OhmConnectSteps from "./components/OhmConnectSteps";
import { ImageTranslation, LanguageTranslation } from "utils/LanguageData";
import {
  LanguageData,
  LoggedInUserId,
} from "services/state";
import {  useRecoilValue } from "recoil";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import CustomHeader from "../Tracking/components/HeaderComponent";
import { analyticsService } from "../../services/analytics";
interface props {
  route?: any;
}
const OhmConnectStepsScreen = ({ route }: props)=> {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onStep1ActionPress = () => {
    analyticsService.track({
      event: "clicked_ohmconnect_signup",
      userId: loggedInUserId,
    });
    const url =  "https://refer.ohm.co/hello999";
    navigation.navigate("Learn",{params:url,screen:"OhmConnectStepsScreen"})
  };

  const onStep3ActionPress = () => {
    analyticsService.track({
      event: "clicked_ohmconnect_screenshot_upload",
      userId: loggedInUserId,
    });
    navigation.navigate("OhmImageUploadScreen", {
      userAction: route?.params?.data?.upsertUserActionAndActionItem,
    });
  };

  const onBackPress = () => {
      navigation.replace("TrackingRoot", {
        screen: "Track",
        params: {
          screen: "TrackingHome",
          params: {
            openActionSheet: true,
          },
        },
      });
  };

  let imageIs = ImageTranslation("OHM_CONNECT_SCREENSHOT", language)
  ? { uri: ImageTranslation("OHM_CONNECT_SCREENSHOT", language) }
  : require("../../assets/images/ohmPhone.png");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <CustomHeader onBackPress={onBackPress} />
      <OhmConnectSteps
        onStep1ActionPress={onStep1ActionPress}
        onStep3ActionPress={onStep3ActionPress}
        OHMImage={imageIs}
        step1ActionText={
          LanguageTranslation("OHMCONNECT_STEP_1_CTA", language) ??
          "Sign up for OhmConnect →"
        }
        step1BodyText={
          LanguageTranslation("OHM_CONNECT_STEP_1_BODY", language) ??
          "You’ll enter your zip code, link your SCE or SDG&E account to OhmConnect, and answer a few questions about your energy usage."
        }
        step1NameText={
          LanguageTranslation("OHMCONNECT_STEP_1_HEADER", language) ??
          "Sign up for OhmConnect"
        }
        step1TitleText={
          LanguageTranslation("OHMCONNECT_STEP_1", language) ?? "Step 1"
        }
        step2BodyText={
          LanguageTranslation("OHMCONNECT_STEP_2_BODY", language) ??
          "Once you’ve made your account, grab a screenshot of your OhmConnect home page to show us you’ve signed up."
        }
        step2NameText={
          LanguageTranslation("OHMCONNECT_STEP_2_HEADER", language) ??
          "Take a screenshot"
        }
        step2TitleText={
          LanguageTranslation("OHMCONNECT_STEP_2", language) ?? "Step 2"
        }
        step3ActionText={
          LanguageTranslation("OHMCONNECT_STEP_3_CTA", language) ??
          "Upload screenshot →"
        }
        step3BodyText={
          LanguageTranslation("OHMCONNECT_STEP_3_HEADER", language) ??
          "Return to this page, upload your screenshot, and earn 20 sprouts!"
        }
        step3TitleText={
          LanguageTranslation("OHMCONNECT_STEP_3", language) ?? "Step 3"
        }
        title={
          LanguageTranslation("OHMCONNECT_HEADER", language) ??
          "Lower your energy bill"
        }
      />
    </SafeAreaView>
  );
};

export default OhmConnectStepsScreen;
