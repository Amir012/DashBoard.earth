import React, { useCallback } from "react";
import { View, TouchableOpacity, Image } from "react-native";
import BackIcon from "../../../../assets/svg/BackIconBeta.svg";
import { styles } from "./styles";
import { ProgressBar } from "react-native-paper";
import Colors from "constants/Colors";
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
  CloseIcon?: any;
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
      {getProgressImage()!=undefined?<View style={styles.Image_Container}>
        <ProgressBar
          progress={getProgressImage()}
          style={styles.progressBar}
          fillStyle={{borderRadius:24}}
          color={Colors.grey}
        />
      </View>:null}
    </View>
  );
};

export default CustomHeader;
