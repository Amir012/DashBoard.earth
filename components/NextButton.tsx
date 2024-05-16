import React, { FC } from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import NextIcon from "../assets/svg/NextIcon.svg";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";
import AntDesign from "react-native-vector-icons/AntDesign";
interface Props {
  onPress?: () => void;
  loading?: any;
  ContainerStyle?: any;
  IconStyle?: any;
}

const NextButton: FC<Props> = ({
  onPress,
  loading,
  ContainerStyle,
  IconStyle,
}) => {
  return (
    <View style={ContainerStyle ? ContainerStyle : styles.container}>
      {loading ? (
        <ActivityIndicator
          style={styles.icon}
          color={Colors.white}
          size="small"
        />
      ) : (
        <TouchableOpacity
          style={IconStyle ? IconStyle : styles.icon}
          onPress={onPress}
        >
          {IconStyle ? (
            <AntDesign name="arrowright" size={20} color={Colors.fff_white} />
          ) : (
            <NextIcon />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default NextButton;

const styles = StyleSheet.create({
  icon: {
    height: 64,
    width: 64,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
  },
});