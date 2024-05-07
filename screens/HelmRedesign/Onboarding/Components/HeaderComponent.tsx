import React, { useCallback } from "react";
import { View, TouchableOpacity, Image } from "react-native";
import BackIcon from "../../../../assets/svg/BackIconBeta.svg";
import { styles } from "./styles";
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
  CloseIcon?:any
}

const CustomHeader: React.FC<Props> = ({
  onBackPress,
  headerProgress,
  headerStyle,
  CloseIcon,
}) => {
  const getProgressImage = useCallback(() => {
    if (headerProgress === undefined) {
      return undefined;

    }
    switch (+headerProgress) {
      case Progress.firstStep:
        return require("../../../../assets/images/HelmRedesignImages/ProgressBar_1.png");
      case Progress.secondStep:
        return require("../../../../assets/images/HelmRedesignImages/ProgressBar_2.png");
      case Progress.thirdStep:
        return require("../../../../assets/images/HelmRedesignImages/ProgressBar_3.png");
      case Progress.fourthStep:
        return require("../../../../assets/images/HelmRedesignImages/ProgressBar_4.png");
      case Progress.fifthStep:
        return require("../../../../assets/images/HelmRedesignImages/ProgressBar_5.png");
        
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
         {CloseIcon? <CloseIcon />: <BackIcon />} 
        </TouchableOpacity>
      </View>
      <View
        style={styles.Image_Container}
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
