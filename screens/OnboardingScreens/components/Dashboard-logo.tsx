import React from "react";
import { View, Image, StyleSheet, Platform } from "react-native";

interface LinkButtonProps {
  LogoStyle?: any;
}

const DashboardLogo = ({ LogoStyle }: LinkButtonProps) => {
  return (
    <View>
      <Image
        source={require("../../../assets/images/DBE_Logo.png")}
        style={LogoStyle ? LogoStyle : styles.logo}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  logo: {
    marginTop: Platform.OS === "ios" ? "25%" : "19%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
});
export { DashboardLogo };
