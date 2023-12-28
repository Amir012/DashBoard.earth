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
interface Props {
  navigation: any;
}
const OnboardingForthScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const handleNavigation = () => {
    navigation.navigate("BetaSocialSignUp");
  };
  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        imageSource={require("../../../assets/images/ProgressBar_3.png")}
      />
      <ScrollView style={{ flexGrow: 1 }} bounces>
        <DashboardLogo LogoStyle={styles.LogoDefault} />
        <OnboardingHeading
          container_style={styles.text_Container}
          des_style={styles.Description}
          description={
            LanguageTranslation("ONBOARDING_SCREEN_3_BODY_1", language)}
          des_line={5}
        />
        <OnboardingHeading
          container_style={styles.text_Container_1}
          des_style={styles.Description}
          description={
            LanguageTranslation("ONBOARDING_VENN_DIAGRAM_HEADER", language)}
          des_line={2}
        />
      </ScrollView>
      <OnboardingBackground />
      <PrimaryButton svg={true} onPress={handleNavigation} />
    </View>
  );
};

export { OnboardingForthScreen };
