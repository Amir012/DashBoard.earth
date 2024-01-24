import { View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import CustomHeader from "../../Compost/Component/HeaderComponent";
import { OnboardingBackground } from "./OnboardingBackground";
import { PrimaryButton } from "./PrimaryButton";
import LottieView from "lottie-react-native";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import { StyleSheet, Platform } from "react-native";

interface Props {
  onBackPress: () => void;
  onNextPress: () => void;
}

const OnboardingSecond: React.FC<Props> = ({
  onBackPress,
  onNextPress,
}) => {
  const animationRef = useRef<LottieView>(null);

  const isScreenHeightLessThan700 = useScreenHeight();

  const [isButtonVisible, setButtonVisibility] = useState(false);

  const handleAnimationFinish = () => {
    setButtonVisibility(true);
  };

  useEffect(() => {
    animationRef.current?.play(2);
  }, []);

  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        headerStyle={
          isScreenHeightLessThan700
            ? styles.SmalldeviceHeader
            : styles.Header_style
        }
        onBackPress={onBackPress}
        imageSource={require("../../../assets/images/ProgressBarBeta_1.png")}
      />
      <LottieView
        ref={animationRef}
        style={
          isScreenHeightLessThan700
            ? styles.smallscreenanimation
            : styles.animation
        }
        source={require("../../../assets/lottie/onboardingDiagram.json")}
        loop={false}
        onAnimationFinish={handleAnimationFinish}
      />
      <OnboardingBackground />
      {isButtonVisible ? (
        <PrimaryButton svg={true} onPress={onNextPress} />
      ) : (
        <></>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Header_style:{
    paddingTop: Platform.OS === "ios" ? "15%" : "15%",
    width: "100%",
    paddingHorizontal: 18,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  SmalldeviceHeader:{
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  animation:{
    width: "97%",
    alignSelf:'center',
    flex:1,
    zIndex:-1,
    marginTop:-100,
  },
  smallscreenanimation:{
    width: "100%",
    alignSelf:'center',
    flex:1,
    zIndex:-1,
    marginTop:-120,
  }
});

export { OnboardingSecond };
