import React, { useCallback } from "react";
import { View, TouchableOpacity, Image } from "react-native";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import { styles } from "../styles";
import { useNavigation } from "@react-navigation/native";

export enum Progress {
  firstStep,
  secondStep,
  thirdStep,
  fourthStep,
  fifthStep,
}

interface Props {
  onBackPress: any;
  headerProgress?: Progress;
  headerStyle?: any;
}

const CustomHeader: React.FC<Props> = ({
  onBackPress,
  headerProgress,
  headerStyle,
}) => {
  const getProgressImage = useCallback(() => {
    if (headerProgress === undefined) {
      return undefined;

    }
    switch (+headerProgress) {
      case Progress.firstStep:
        return require("../../../assets/images/ProgressBar-1.png");
      case Progress.secondStep:
        return require("../../../assets/images/ProgressBar-2.png");
      case Progress.thirdStep:
        return require("../../../assets/images/ProgressBar-3.png");
      case Progress.fourthStep:
        return require("../../../assets/images/ProgressBar-4.png");
      case Progress.fifthStep:
        return require("../../../assets/images/ProgressBar-5.png");
        
      default:
        return undefined;
    }
  }, [headerProgress]);
  
  return (
    <View style={[headerStyle ? headerStyle : styles.welcome_compost_header]}>
      <View style={{ backgroundColor: "transparent" }}>
        <TouchableOpacity
          style={styles.back_button_touch}
          onPress={onBackPress}
        >
          <BackIcon />
        </TouchableOpacity>
      </View>
      <View
        style={{
          justifyContent: "center",
          paddingLeft: "7%",
          flex: 1,
          backgroundColor: "transparent",
        }}
      >
        <Image
          source={getProgressImage()}
          style={{ width: "96%" }}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

export default CustomHeader;
