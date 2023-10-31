import React from "react";
import { View, TouchableOpacity, Image } from "react-native";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import { styles } from "../styles";
import { BlurView, VibrancyView } from "@react-native-community/blur";
interface Props {
  onPressBack: any;
  headerStyle: any;
  imageSource: any;
}
const CustomHeader: React.FC<Props> = ({
  onPressBack,
  headerStyle,
  imageSource,
}) => {
  return (
    <View style={[styles.welcome_compost_header]}>
      <View style={{ backgroundColor: "transparent" }}>
        <TouchableOpacity
          style={styles.back_button_touch}
          onPress={onPressBack}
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
          source={imageSource}
          style={{ width: "97%" }}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

export default CustomHeader;
