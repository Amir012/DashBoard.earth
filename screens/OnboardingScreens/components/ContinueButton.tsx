import { Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { styles } from "../styles";
import Arrow from "../../../assets/svg/Arrow.svg";

interface Props {
  lable: any;
  onPress: any;
}
const ContinueButton: React.FC<Props> = ({ lable, onPress }) => {
  return (
    <View>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.4}
        style={styles.continueButton}
      >
        <Text style={styles.Continuetext}>{lable}</Text>
        <View style={styles.arrowButton}>
          <Arrow />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ContinueButton;
