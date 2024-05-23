import React, { useCallback } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import BackIcon from "../../../../assets/svg/BackIconBeta.svg";
import { styles } from "./styles";
import { ProgressBar } from "react-native-paper";
import Colors from "constants/Colors";
import Animated from "react-native-reanimated";
export enum Progress {
  firstStep,
  secondStep,
  thirdStep,
  fourthStep,
  fifthStep,
}
interface Props {
  onBackPress?: () => void;
  headerProgress?: Progress;
  headerStyle?: any;
  CloseIcon?: any;
  HeadingText?: string;
  HeadingStyle?: any;
}

const CustomHeader: React.FC<Props> = ({
  onBackPress,
  headerProgress,
  headerStyle,
  CloseIcon,
  HeadingText,
  HeadingStyle,
}) => {
  const getProgressImage = useCallback(() => {
    if (headerProgress === undefined) {
      return undefined;
    }
    switch (+headerProgress) {
      case Progress.firstStep:
        return 0.3;
      case Progress.secondStep:
        return 0.4;
      case Progress.thirdStep:
        return 0.5;
      case Progress.fourthStep:
        return 0.7;
      case Progress.fifthStep:
        return 0.9;

      default:
        return undefined;
    }
  }, [headerProgress]);
  const progressBarStyle =
    headerProgress === Progress.firstStep
      ? [styles.progressBar_radius]
      : [{ borderRadius: 50 }];

  return (
    <View style={[headerStyle ? headerStyle : styles.welcome_compost_header]}>
      <View style={{ backgroundColor: "transparent" }}>
        <TouchableOpacity
          style={styles.back_button_touch}
          onPress={onBackPress}
        >
          {CloseIcon ? <CloseIcon /> : <BackIcon />}
        </TouchableOpacity>
      </View>
      {getProgressImage() != undefined ? (
        <Animated.View style={styles.Image_Container}>
          <ProgressBar
            progress={getProgressImage()}
            style={styles.progressBar}
            color={Colors.grey}
            fillStyle={progressBarStyle}
          />
        </Animated.View>
      ) : null}
      {HeadingText && (
        <Text style={HeadingStyle ? HeadingStyle : styles.HeadingText}>
          {HeadingText}
        </Text>
      )}
    </View>
  );
};

export default CustomHeader;
