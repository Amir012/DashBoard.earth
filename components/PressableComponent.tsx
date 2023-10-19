import { Platform, Pressable, TouchableOpacity } from "react-native";

const PressableComponent =
  Platform.OS === "android" ? Pressable : TouchableOpacity;

export default PressableComponent;
