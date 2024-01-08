import { ScrollView, View } from "react-native";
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
import { analyticsService } from "services/analytics";
import useScreenHeight from "components/UserscreenHeight";
interface Props {
  navigation: any;
}
const OnboardingThirdScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const isScreenHeightLessThan700 = useScreenHeight();
  const handleNavigation=()=>{
    analyticsService.track({
      event: "clicked_next_climate_anxiety_screen",
      userId: "",
    });
    navigation.navigate("Onboarding4")
  }
  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
       headerStyle={isScreenHeightLessThan700?styles.SmalldeviceHeader:null}
        imageSource={require("../../../assets/images/VariableProgressBar_2.png")}
      />
      <ScrollView style={styles.scrollview}>
      <DashboardLogo LogoStyle={styles.LogoDefault} />
       <View style={{flex:1}}>
       <OnboardingHeading
       container_style={isScreenHeightLessThan700?styles.main_conatiner:null}
        des_style={styles.Description}
          description={
            LanguageTranslation("ONBOARDING_SCREEN_2_BODY_1", language)}
          des_line={4}
        />
        <OnboardingHeading
        container_style={isScreenHeightLessThan700?styles.smallScreenconatiner:styles.container}
        des_style={styles.Description}
          description={
            LanguageTranslation("ONBOARDING_SCREEN_2_BODY_2", language)}
          des_line={2}
        />
       </View>
      </ScrollView>
      <OnboardingBackground />
      <PrimaryButton svg={true} onPress={handleNavigation}/>
    </View>
  );
};

export { OnboardingThirdScreen };
