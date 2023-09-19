import React from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  Text,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Back from "assets/svg/back.svg";
import Colors from "constants/Colors";
import TitleText from "./TitleText";
import Fire from "../assets/svg/Fire.svg";
import Plant from "../assets/svg/PottedPlant.svg";

interface Props {
  image: any;
  title?: string;
  showBackButton?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  customBack?: any;
}

const CompostHeader: React.FC<Props> = ({
  image,
  customBack,
  title,
  showBackButton = false,
  containerStyle,
  titleStyle,
}) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={{ paddingLeft: 20 }}>
        <Image
          style={{ height: 32, width: 32, borderRadius: 27 }}
          source={image}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          flex: 1,
          justifyContent: "flex-end",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            paddingRight: 16,
          }}
        >
          <Fire />
          <Text>1</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            paddingRight: 8,
          }}
        >
          <Plant />
          <Text>0</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    paddingHorizontal: 15,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  titleText: {
    textAlign: "center",
    textTransform: "capitalize",
  },
  placeholder: {
    height: 25,
    width: 25,
  },
});

export default CompostHeader;
