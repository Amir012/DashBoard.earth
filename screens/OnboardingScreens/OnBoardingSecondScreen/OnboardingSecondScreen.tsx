import {  ScrollView,  View,  } from "react-native";
import React from "react";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, } from "services/state";
import CustomHeader from "../../Beta/Component/HeaderComponent";
import { OnboardingBackground } from "../components/OnboardingBackground";
import OnboardingHeading from "../components/OnboardingHeading";
interface Props {
  navigation: any;
}
const OnboardingSecondScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        onPressBack={() => {
          navigation.goBack();
        }}
        imageSource={require("../../../assets/images/ProgressBarBeta_1.png")}
      />
      <ScrollView>
      <OnboardingHeading
          description={LanguageTranslation("ONBOARDING_VENN_DIAGRAM_HEADER",language)||"Here’s what we know:"}
          des_line={2}
        />
      </ScrollView>
        <OnboardingBackground/>
    </View>
  );
};

export {OnboardingSecondScreen};