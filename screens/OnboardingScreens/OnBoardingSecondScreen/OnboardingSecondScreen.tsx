import { View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { styles } from "./styles";
import CustomHeader from "../../Beta/Component/HeaderComponent";
import { OnboardingBackground } from "../components/OnboardingBackground";
import { PrimaryButton } from "../components/PrimaryButton";
import LottieView from "lottie-react-native";
import { analyticsService } from "services/analytics";
import useScreenHeight from "components/UserscreenHeight";

interface Props {
  navigation: any;
}
const OnboardingSecondScreen: React.FC<Props> = ({ navigation }) => {
  const animationRef = useRef<LottieView>(null);

  const isScreenHeightLessThan700 = useScreenHeight();

  const handleNavigation = () => {
    analyticsService.track({
      event: "clicked_next_venn_diagram_screen",
    });
    navigation.navigate("Onboarding3");
  };
  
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
        headerStyle={isScreenHeightLessThan700 ? styles.SmalldeviceHeader : styles.Header_style}
        onPressBack={() => {
          navigation.goBack();
        }}
        imageSource={require("../../../assets/images/ProgressBarBeta_1.png")}
      />
      <LottieView
        ref={animationRef}
        style={isScreenHeightLessThan700 ? styles.smallscreenanimation : styles.animation}
        source={require("../../../assets/lottie/onboardingDiagram.json")}
        loop={false}
        onAnimationFinish={handleAnimationFinish}
      />
      <OnboardingBackground />
      {isButtonVisible ? (
        <PrimaryButton svg={true} onPress={handleNavigation} />
      ) : <></>}
    </View>
  );
};

export { OnboardingSecondScreen };
