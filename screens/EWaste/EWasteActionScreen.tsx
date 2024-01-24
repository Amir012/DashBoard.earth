import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useNavigation } from "@react-navigation/native";
import EWasteSteps from "./components/EWasteSteps";
import { useRecoilValue } from "recoil";
import { Platform } from "react-native";
interface Props {}

const EWasteActionScreen = ({}: Props) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation();
  const handleNavigation = () => {
    navigation.navigate("ImageUploadScreen");
  };
  const openFullScreenMap = () => {
    navigation.navigate("FullScreenMap");
  };
  return (
    <EWasteSteps
      headerstyle={{ marginTop: Platform.OS === "ios" ? "15%" : "13%" }}
      onBackPress={() => {
        navigation.goBack();
      }}
      headerText={LanguageTranslation("EWASTE_HEADER", language)}
      step1Title={LanguageTranslation("EWASTE_STEP_1", language)}
      step1HeaderTitle={LanguageTranslation("EWASTE_STEP_1_HEADER", language)}
      step1Body={LanguageTranslation("EWASTE_STEP_1_BODY", language)}
      step2Title={LanguageTranslation("EWASTE_STEP_2", language)}
      step2HeaderTitle={LanguageTranslation("EWASTE_STEP_2_HEADER", language)}
      step3Title={LanguageTranslation("EWASTE_STEP_3", language)}
      step3HeaderTitle={LanguageTranslation("EWASTE_STEP_3_HEADER", language)}
      buttonText={LanguageTranslation("EWASTE_CTA", language)}
      ButtonOnpress={handleNavigation}
      OnMapPress={openFullScreenMap}
    />
  );
};

export default EWasteActionScreen;
