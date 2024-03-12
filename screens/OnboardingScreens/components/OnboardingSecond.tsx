import { Image, Text, View } from "react-native";
import React from "react";
import CustomHeader, {
  Progress,
} from "../../Tracking/components/HeaderComponent";
import { OnboardingBackground } from "./OnboardingBackground";
import { PrimaryButton } from "./PrimaryButton";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import { StyleSheet, Platform } from "react-native";
import Typography from "constants/Typography";
interface Props {
  onBackPress: () => void;
  onNextPress: () => void;
  HeadingText?:string;
}

const OnboardingSecond: React.FC<Props> = ({ onBackPress, onNextPress,HeadingText }) => {
  const isScreenHeightLessThan700 = useScreenHeight();

  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        onBackPress={onBackPress}
        headerProgress={Progress.firstStep}
      />
      <View style={{flex:1}}>
        <Text style={isScreenHeightLessThan700?styles.HeadingTextForSmallDevice:styles.HeadingText}>{HeadingText}</Text>
        <Image
        style={
          isScreenHeightLessThan700
            ? styles.smallscreenanimation
            : styles.animation
        }
        resizeMode="contain"
        source={require("../../../assets/images/Venndiagram.png")}
      />
      </View>
      <OnboardingBackground />

      <PrimaryButton svg={true} onPress={onNextPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Header_style: {
    paddingTop: Platform.OS === "ios" ? "15%" : "15%",
    width: "100%",
    paddingHorizontal: 18,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  SmalldeviceHeader: {
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  HeadingTextForSmallDevice:{
    marginTop:39,
    alignSelf:"center",
    ...Typography.gilroy_semibold_32_384,
    color:Colors.primaryGround900,
    marginBottom:21,
  },
  HeadingText:{
    marginTop:89,
    alignSelf:"center",
    ...Typography.gilroy_semibold_32_384,
    color:Colors.primaryGround900,
    marginBottom:21,
  },
  animation: {
    width: "97%",
    alignSelf: "center",
    height: 389,
  },
  smallscreenanimation: {
    width: "100%",
    alignSelf: "center",
    height: 349,
  },
});

export { OnboardingSecond };
