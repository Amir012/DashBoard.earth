import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
export const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
