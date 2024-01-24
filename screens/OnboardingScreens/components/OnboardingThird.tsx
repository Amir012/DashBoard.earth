import { ScrollView, View } from "react-native";
import React from "react";
import CustomHeader from "../../Compost/Component/HeaderComponent";
import { OnboardingBackground } from "./OnboardingBackground";
import OnboardingHeading from "./OnboardingHeading";
import { PrimaryButton } from "./PrimaryButton";
import { DashboardLogo } from "./Dashboard-logo";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Platform } from "react-native";

interface Props {
  onboardingTitle1Text: string;
  onboardingTitle2Text: string;
  onBackPress: () => void;
  onNextPress: () => void;
}

const OnboardingThird: React.FC<Props> = ({
  onboardingTitle1Text,
  onboardingTitle2Text,
  onBackPress,
  onNextPress,
}) => {
  const isScreenHeightLessThan700 = useScreenHeight();
  
  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        onBackPress={onBackPress}
        headerStyle={
          isScreenHeightLessThan700 ? styles.SmalldeviceHeader : null
        }
        imageSource={require("../../../assets/images/VariableProgressBar_2.png")}
      />
      <ScrollView style={styles.scrollview}>
        <DashboardLogo LogoStyle={styles.LogoDefault} />
        <View style={{ flex: 1 }}>
          <OnboardingHeading
            container_style={
              isScreenHeightLessThan700 ? styles.main_conatiner : null
            }
            des_style={styles.Description}
            description={onboardingTitle1Text}
            des_line={4}
          />
          <OnboardingHeading
            container_style={
              isScreenHeightLessThan700
                ? styles.smallScreenconatiner
                : styles.container
            }
            des_style={styles.Description}
            description={onboardingTitle2Text}
            des_line={2}
          />
        </View>
      </ScrollView>
      <OnboardingBackground />
      <PrimaryButton svg={true} onPress={onNextPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Description: {
    ...Typography.gilroy_semibold_32_384,
    color: Colors.primaryGround900,
    paddingVertical: "1%",
    paddingRight: "10%",
  },
  container: {
    marginTop: 50,
    paddingHorizontal: 37,
    zIndex: 1,
  },
  smallScreenconatiner:{
    marginTop: 60,
    paddingHorizontal: 17,
    zIndex: 1,
  },
  LogoDefault: {
    marginTop: Platform.OS === "ios" ? "5%" : "5%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  SmalldeviceHeader: {
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  main_conatiner: {
    marginTop: "7%",
    paddingHorizontal: 17,
    zIndex: 1,
  },
  scrollview: { flexGrow: 1, marginBottom: 30, zIndex: 1 },
});

export { OnboardingThird };
