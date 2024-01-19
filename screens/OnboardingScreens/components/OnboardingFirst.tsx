import React from "react";
import { Text, View, TouchableOpacity } from "react-native";
import { DashboardLogo } from "screens/OnboardingScreens/components/Dashboard-logo";
import useScreenHeight from "components/UserscreenHeight";
import OnboardingHeading from "screens/OnboardingScreens/components/OnboardingHeading";
import { PrimaryButton } from "screens/OnboardingScreens/components/PrimaryButton";
import { LinkPrimaryButton } from "screens/OnboardingScreens/components/LinkPrimaryButton";
import { OnboardingBackground } from "screens/OnboardingScreens/components/OnboardingBackground";
import { Platform, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

interface Props {
  firstExperiment: boolean;
  onboardingTitle: string;
  buttonCTA: string;
  onCTAPress: () => void;
  onNonResidentPress: () => void;
  nonResidentText: string;
  signInButtonText: string;
  alreadyHaveAnAccountText: string;
  onSignInPress: () => void;
  onboardingDescripton: string;
}

const OnboardingFirst = ({
  firstExperiment,
  onboardingTitle,
  buttonCTA,
  onCTAPress,
  onNonResidentPress,
  nonResidentText,
  signInButtonText,
  alreadyHaveAnAccountText,
  onSignInPress,
  onboardingDescripton,
}: Props) => {
  const isScreenHeightLessThan700 = useScreenHeight();

  return (
    <View style={styles.main_container}>
      <DashboardLogo
        LogoStyle={isScreenHeightLessThan700 ? styles.logostyle : null}
      />
      <OnboardingHeading
        container_style={
          isScreenHeightLessThan700
            ? styles.smallDeviceTextContainer
            : styles.text_Container
        }
        title_style={styles.Welcome_heading}
        des_style={
          isScreenHeightLessThan700
            ? styles.Descriptionforsmalldevice
            : styles.Description
        }
        des_line={isScreenHeightLessThan700 ? 3 : 4}
        title={onboardingTitle}
        description={onboardingDescripton}
      />
      <View style={{ zIndex: 1 }}>
        <PrimaryButton
          onPress={onCTAPress}
          buttonStyle={
            isScreenHeightLessThan700
              ? styles.smallScreenget_started
              : styles.get_started
          }
          title={buttonCTA}
        />
      </View>
      <LinkPrimaryButton
        button_conatiner={
          isScreenHeightLessThan700 ? styles.button_container : null
        }
        onPress={onSignInPress}
        text={signInButtonText}
        first_text={alreadyHaveAnAccountText}
      />
      <View style={styles.notLAContainer}>
        <TouchableOpacity onPress={onNonResidentPress}>
          <Text
            style={[firstExperiment ? styles.notLaText : styles.notLAText_2]}
          >
            {nonResidentText}
          </Text>
        </TouchableOpacity>
      </View>
      {firstExperiment ? <OnboardingBackground /> : null}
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
  logostyle: {
    marginTop: "13%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  button_container: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    marginHorizontal: 26,
    marginBottom: 20,
    marginTop: "3%",
    zIndex: 1,
  },
  text_Container: {
    marginTop: Platform?.OS === "ios" ? "13%" : "10%",
    paddingHorizontal: 39,
  },
  smallDeviceTextContainer: {
    marginTop: "8%",
    paddingLeft: 20,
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
  Descriptionforsmalldevice: {
    ...Typography.gilroy_semibold_32_384,
    color: Colors.primaryGround900,
    paddingVertical: 32,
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
  smallScreenget_started:{
    backgroundColor: Colors.compost_green,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "96%",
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
  notLAText_2:{
      color: Colors.primaryGround900,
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
