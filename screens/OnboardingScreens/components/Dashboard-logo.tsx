import React from "react";
import { View, Image } from "react-native";

interface LinkButtonProps {
  LogoStyle: any;
}

const DashboardLogo = ({ LogoStyle }: LinkButtonProps) => {
  return (
    <View>
      <Image
        source={require("../../../assets/images/DBE_Logo.png")}
        style={LogoStyle}
      />
    </View>
  );
};

export { DashboardLogo };
