import { View } from "react-native";
import React from "react";
import CustomHeader from "../../Compost/Component/HeaderComponent";
import { OnboardingBackground } from "./OnboardingBackground";
import OnboardingHeading from "./OnboardingHeading";
import { PrimaryButton } from "./PrimaryButton";
import { DashboardLogo } from "./Dashboard-logo";
import { ScrollView } from "react-native-gesture-handler";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Platform } from "react-native";

interface Props {
  onboardingHeader1Text: string;
  onboardingHeader2Text: string;
  onBackPress: () => void;
  onNextPress: () => void;
}

const OnboardingForth: React.FC<Props> = ({
  onboardingHeader1Text,
  onboardingHeader2Text,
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
        imageSource={require("../../../assets/images/ProgressBar_3.png")}
      />
      <ScrollView style={{ flexGrow: 1, zIndex: 1 }} bounces={false}>
        <DashboardLogo LogoStyle={styles.LogoDefault} />
        <OnboardingHeading
          container_style={
            isScreenHeightLessThan700 ? styles.main_conatiner : null
          }
          des_style={styles.Description}
          description={onboardingHeader1Text}
          des_line={5}
        />
        <OnboardingHeading
          container_style={
            isScreenHeightLessThan700
              ? styles.smallScreenconatiner
              : styles.Component_Container
          }
          des_style={styles.Description}
          description={onboardingHeader2Text}
          des_line={2}
        />
      </ScrollView>
      <OnboardingBackground />
      <PrimaryButton svg={true} onPress={onNextPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Description:{
    ...Typography.gilroy_semibold_32_384,
    color:Colors.primaryGround900,
    paddingVertical:"1%",
  },
  text_Container:{
    marginTop:Platform?.OS==="ios"?80:40,
    paddingHorizontal:37,
  },
  text_Container_1:{
    marginTop:Platform?.OS==="ios"?40:10,
    paddingHorizontal:37,
  },
  SmalldeviceHeader: {
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  main_conatiner: {
    marginTop: "9%",
    paddingLeft: 17,
    paddingRight:"15%",
    zIndex: 1,
  },
  LogoDefault: {
    marginTop: Platform.OS === "ios" ? "5%" : "5%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  Component_Container:{marginTop:50,paddingHorizontal:37},
  smallScreenconatiner:{
    marginTop: 60,
    paddingHorizontal: 17,
    zIndex: 1,
  },
  
});

export { OnboardingForth };
