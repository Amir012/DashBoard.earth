import React from "react";
import { View, TouchableOpacity, Image } from "react-native";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import { styles } from "../styles";
import { useNavigation } from "@react-navigation/native";
interface Props {
  onPressBack?: any;
  imageSource?: any;
  headerStyle?: any;
}
const CustomHeader: React.FC<Props> = ({ onPressBack, imageSource, headerStyle }) => {
  const navigation = useNavigation<any>();
  const handleNavigation = () => {
    navigation.goBack();
  };
  const handlePressBack = onPressBack || handleNavigation;
    return (
    <View style={[headerStyle?headerStyle:styles.welcome_compost_header]}>
      <View style={{ backgroundColor: "transparent" }}>
        <TouchableOpacity
          style={styles.back_button_touch}
          onPress={handlePressBack}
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
