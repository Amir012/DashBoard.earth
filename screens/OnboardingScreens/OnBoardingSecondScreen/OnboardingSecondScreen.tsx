import { View } from "react-native";
import React, { useState } from "react";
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
  return (
    <View style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        headerStyle={isScreenHeightLessThan700?styles.SmalldeviceHeader:styles.Header_style}
        onPressBack={() => {
          navigation.goBack();
        }}
        imageSource={require("../../../assets/images/ProgressBarBeta_1.png")}
      />
      <LottieView
        style={isScreenHeightLessThan700?styles.smallscreenanimation:styles.animation}
        source={{
          uri: "https://lottie.host/ca1ef4d0-4d54-445a-8b96-f0edc3ecebed/M3d1SO0z8J.json",
        }}
        autoPlay
        loop={false}
        onAnimationFinish={handleAnimationFinish}
      />
      <OnboardingBackground />
      {isButtonVisible ? (
        <PrimaryButton svg={true} onPress={handleNavigation} />
    ):<></>}
    </View>
  );
};

export { OnboardingSecondScreen };
