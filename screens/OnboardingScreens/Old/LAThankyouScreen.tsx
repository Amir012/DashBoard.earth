import Colors from "constants/Colors";
import React from "react";
import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import { styles } from "./styles";
import { FontAwesome } from "@expo/vector-icons";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Button from "components/Button";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";

interface Props {
  navigation: any;
  route: any;
}
const LAThankYouScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const key = route?.params?.key;
  const { Segment } = useSegment();

  const handleGoBack = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "OnboardingScreen1" }],
    });
  };
  const handleNext = () => {
    analytics.track("onboarding_survey_button_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_survey_button_clicked",
    });
    navigation.navigate("WebView", {
      uri: "https://docs.google.com/forms/d/e/1FAIpQLSd7F-PS6AxgudVzs3QZhTEmlSKtnXZl7KWI1q3sQSGz6hl7BA/viewform?usp=sf_link",
      key,
    });
  };
  return (
    <View style={styles.LaThankyouMain}>
      <ImageBackground
        style={styles.LaThankyouImg}
        resizeMode="stretch"
        source={require("../../../assets/images/OnboardingThankyouBackground.png")}
      >
        <TouchableOpacity
          style={styles.LaThankyouBackBtn}
          onPress={handleGoBack}
        >
          <FontAwesome
            name="angle-left"
            size={32}
            color={Colors.warmNeutralGround}
          />
        </TouchableOpacity>
        <Text style={styles.LaThankyouTitle}>
          {LanguageTranslation("NON_RESIDENT_COMPLETION_TITLE", language)}
        </Text>
        <View
          style={{
            marginTop: "35%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={styles.LaThankyouDetail}>
            {LanguageTranslation("NON_RESIDENT_COMPLETION_TEXT", language)}
          </Text>
          <Button
            onPress={handleNext}
            style={styles.LaThankyouBtn}
            labelStyle={styles.LaThankyouBtnText}
            type="primary"
            label={LanguageTranslation("TAKE_SURVEY", language)}
          />
        </View>
      </ImageBackground>
    </View>
  );
};
export default LAThankYouScreen;
