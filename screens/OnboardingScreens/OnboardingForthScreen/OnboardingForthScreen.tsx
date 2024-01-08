import { View } from "react-native";
import React from "react";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import CustomHeader from "../../Beta/Component/HeaderComponent";
import { OnboardingBackground } from "../components/OnboardingBackground";
import OnboardingHeading from "../components/OnboardingHeading";
import { PrimaryButton } from "../components/PrimaryButton";
import { DashboardLogo } from "../components/Dashboard-logo";
import { ScrollView } from "react-native-gesture-handler";
import { analyticsService } from "services/analytics";
import useScreenHeight from "components/UserscreenHeight";
interface Props {
  navigation: any;
}
const OnboardingForthScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const isScreenHeightLessThan700 = useScreenHeight();
  const handleNavigation = () => {
    analyticsService.track({
      event: "clicked_next_app_overview_screen",
    });
    navigation.navigate("BetaSocialSignUp");
  };
  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        headerStyle={isScreenHeightLessThan700?styles.SmalldeviceHeader:null}
        imageSource={require("../../../assets/images/ProgressBar_3.png")}
      />
      <ScrollView style={{ flexGrow: 1, zIndex: 1 }} bounces={false}>
        <DashboardLogo LogoStyle={styles.LogoDefault} />
        <OnboardingHeading
          container_style={isScreenHeightLessThan700?styles.main_conatiner:null}
          des_style={styles.Description}
          description={LanguageTranslation(
            "ONBOARDING_SCREEN_3_BODY_1",
            language
          )}
          des_line={5}
        />
        <OnboardingHeading
         container_style={isScreenHeightLessThan700?styles.smallScreenconatiner:styles.Component_Container}
          des_style={styles.Description}
          description={LanguageTranslation(
            "ONBOARDING_SCREEN_3_BODY_2",
            language
          )}
          des_line={2}
        />
      </ScrollView>
      <OnboardingBackground />
      <PrimaryButton svg={true} onPress={handleNavigation} />
    </View>
  );
};

export { OnboardingForthScreen };
