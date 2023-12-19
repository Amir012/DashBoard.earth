import { Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { styles } from "../styles";
import Arrow from "../../../../assets/svg/Arrow.svg";

interface Props {
  label: any;
  onPress: any;
}
const ContinueButton: React.FC<Props> = ({ label, onPress }) => {
  return (
    <View>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.4}
        style={styles.continueButton}
      >
        <Text style={styles.Continuetext}>{label}</Text>
        <View style={styles.arrowButton}>
          <Arrow />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ContinueButton;
