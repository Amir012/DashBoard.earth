import React from "react";
import { Text, View, StyleSheet, Platform } from "react-native";
import { OnboardingBackground } from "../components/OnboardingBackground";
import { PrimaryButton } from "../components/PrimaryButton";
import { LinkPrimaryButton } from "../components/LinkPrimaryButton";
import { DashboardLogo } from "../components/Dashboard-logo";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import OnboardingHeading from "../components/OnboardingHeading";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { TouchableOpacity } from "react-native-gesture-handler";
interface Props {
  naviagtion: any;
}

const OnboardingFirst = ({ navigation }: Props) => {
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const handleNavigation = () => {
    analyticsService.track({
      event: "get_started_clicked",
    });
    navigation.navigate("Onboarding2");
  };
  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };
  const handleSignIn=()=>{
      navigation.navigate("CompostSignInScreen");
  }
  return (
    <View style={styles.main_container}>
      <DashboardLogo />
      <OnboardingHeading
        container_style={styles.text_Container}
        title_style={styles.Welcome_heading}
        des_style={styles.Description}
        title={LanguageTranslation("SPLASH_SCREEN_HEADER", language)}
        description={LanguageTranslation("SPLASH_SCREEN_BODY", language)}
      />
      <View style={{ zIndex: 1 }}>
        <PrimaryButton
          onPress={handleNavigation}
          buttonStyle={styles.get_started}
          title={LanguageTranslation("SPLASH_SCREEN_CTA", language)}
        />
      </View>
      <LinkPrimaryButton
        onPress={handleSignIn}
        text={LanguageTranslation("ENTRY_LOG_IN", language)}
        first_text={LanguageTranslation(
          "ENTRY_ALREADY_HAVE_AN_ACCOUNT",
          language
        )}
      />
      <View style={styles.notLAContainer}>
        <TouchableOpacity style={styles.notLaFlow} onPress={handleNonResident}>
          <Text style={[styles.notLaText]}>
            {LanguageTranslation("ENTRY_NOT_AN_LA_RESIDENT", language)}
          </Text>
        </TouchableOpacity>
      </View>
      <OnboardingBackground />
    </View>
  );
};
const styles = StyleSheet.create({
  main_container: { flex: 1, backgroundColor: Colors.white },
  loginButton: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    marginHorizontal: 26,
    marginBottom: 20,
    marginTop: "4%",
  },
  text_Container: {
    marginTop:Platform?.OS==="ios"?"13%":'10%',
    paddingHorizontal: 39,
  },
  Welcome_heading: {
    ...Typography.giloryBold_55_line60,
    letterSpacing: 0.25,
    color: Colors.primaryGround900,
  },
  Description: {
    ...Typography.gilroy_semibold_32_384,
    color: Colors.primaryGround900,
    paddingVertical: 32,
    paddingRight: 30,
  },
  get_started: {
    backgroundColor: Colors.compost_green,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "83%",
    height: 60,
    paddingVertical: 15,
    borderRadius: 40,
    marginTop: 10,
  },
  notLAContainer: {
    position: "absolute",
    flex: 1,
    bottom: 22,
    zIndex: 1,
    alignSelf: "center",
  },
  notLaText: {
    color: Colors.white,
    opacity: 0.9,
    textDecorationLine: "underline",
    ...Typography.gilroyBold_16_line21,
    letterSpacing: 0.48,
  },
  notLaFlow: {
    textAlign: "center",
  },
});
export { OnboardingFirst };
