import React from "react";
import { Text, View, TouchableOpacity, ImageBackground } from "react-native";
import { DashboardLogo } from "screens/OnboardingScreens/components/Dashboard-logo";
import useScreenHeight from "components/UserscreenHeight";
import OnboardingHeading from "screens/OnboardingScreens/components/OnboardingHeading";
import { PrimaryButton } from "screens/OnboardingScreens/components/PrimaryButton";
import { LinkPrimaryButton } from "screens/OnboardingScreens/components/LinkPrimaryButton";
import { OnboardingBackground } from "screens/OnboardingScreens/components/OnboardingBackground";
import { Platform, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { LinearGradient } from "expo-linear-gradient";

interface Props {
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

const OnboardingFirstVarient_A = ({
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
    <ImageBackground
    source={require("../../../../assets/images/Neighborhood_background.png")}
    style={styles.main_container}
    resizeMode="stretch">
          <View style={{flex:1}}>
      <DashboardLogo
        LogoStyle={isScreenHeightLessThan700 ? styles.logostyle : null}
      />
      <OnboardingHeading
        container_style={styles.text_Container}
        des_line={3}
        title={onboardingTitle}
        des_style={isScreenHeightLessThan700?styles.smallDeviceDes:styles.Description}
        description={onboardingDescripton}
      />
      <View style={{ paddingTop: 20, zIndex: 1 }}>
        <LinearGradient
              style={isScreenHeightLessThan700 ? styles.smallScreenget_started:styles.button_getStaeted}
              locations={[0, 0.7, 1]}
              colors={[
                Colors.get_started_gradient_1,
                Colors.get_started_gradient_2,
                Colors.get_started_gradient_3,
              ]}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0.5 }}
            >
              <TouchableOpacity
                style={[styles.beta_button_1, { backgroundColor: "#FFFFFF" }]}
                onPress={onCTAPress}
              >
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text style={styles.getStarted_text_button}>
                    {buttonCTA}
                  </Text>
                </View>
              </TouchableOpacity>
            </LinearGradient>
      </View>
      <LinkPrimaryButton
        button_conatiner={styles.button_container}
        textStyle={styles.LoginText}
        onPress={onSignInPress}
        text={signInButtonText}
        first_text={alreadyHaveAnAccountText}
      />
      <View style={styles.notLAContainer}>
        <TouchableOpacity onPress={onNonResidentPress}>
          <Text
            style={styles.notLaText}
          >
            {nonResidentText}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  getStarted_text_button: {
    color: Colors.primaryGround900,
    paddingVertical: 10,
    ...Typography.Coompost_welcome_button,
    paddingLeft: 5,
  },

  beta_button_1: {
    width: "98.7%",
    borderRadius: 30,
    backgroundColor: "#FFFFFFE5",
    height: 49,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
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
    paddingHorizontal: '6%',
    width: "100%",
  },
  smallDeviceTextContainer: {
    marginTop: "8%",
    paddingLeft: 20,
    alignItems: "center",
  },
  Welcome_heading: {
    ...Typography.giloryBold_55_line60,
    letterSpacing: 0.25,
    color: Colors.primaryGround900,
  },
  smallDeviceDes:{
    textAlign:'center',
    marginTop: "10%",
    color: "#253837",
    marginBottom:"18%",
    ...Typography.gilroy_bold_32_384,
  },
  LoginText: {
    color: Colors.warmNaturalType,
    ...Typography.gilorybold_14_line20,
  },
  Description: {
    textAlign:'center',
    marginTop: "18%",
    color: "#253837",
    marginBottom:"35%",
    ...Typography.gilroy_bold_32_384,
  },
  Descriptionforsmalldevice: {
    ...Typography.gilroy_semibold_32_384,
    color: Colors.primaryGround900,
    textAlign: "center",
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
  button_getStaeted: {
    // backgroundColor: Colors.lightGreen,
    width: "80%",
    justifyContent: "center",
    alignSelf:'center',
    height: 52,
    borderRadius: 30,
  },
  smallScreenget_started: {
    backgroundColor: Colors.compost_green,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "90%",
    height: 52,
    paddingVertical: 15,
    borderRadius: 30,
    marginTop: 10,
  },
  notLAContainer: {
    position: "absolute",
    flex: 1,
    bottom: 32,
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
  notLAText_2: {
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

export { OnboardingFirstVarient_A };
