import React from "react";
import { View, StyleSheet } from "react-native";
import Globe from "../../../assets/svg/Globe.svg";
import Cabby from "../../../assets/svg/Cabby.svg";

interface Props {
  showCabby?: boolean;
}

const GlobeLogo = ({ showCabby }: Props) => {
  return (
    <View style={styles.container}>
      {showCabby && <Cabby style={styles.cabby} />}
      <Globe style={styles.globe} />
    </View>
  );
};

export default GlobeLogo;

const styles = StyleSheet.create({
  globe: {
    top: 45,
    position: "absolute",
  },
  cabby: {
    top: 0,
    left: 0,
    position: "absolute",
  },
  container: {
    height: 330,
    width: 247,
  },
});
