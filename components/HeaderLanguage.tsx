import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import Colors from "constants/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LanguageIcon from "assets/svg/LanguageIcon.svg";
import Constants from "expo-constants";

interface Props {
  title: string;
  onPressBack: () => void;
  onPressLangugae: () => void;
  right: any;
}
const HeaderLanguage: React.FC<Props> = ({
  title,
  onPressBack,
  onPressLangugae,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View>
      <View style={styles.container}>
        <View />
        {Constants?.manifest?.extra?.production === false ||
        Constants?.manifest2?.extra?.expoClient?.extra?.production === false ? (
          <Text style={styles.titleText}>StageDB Sprint23-updates</Text>
        ) : null}
        <TouchableOpacity style={styles.button} onPress={onPressLangugae}>
          <LanguageIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  titleText: {
    fontSize: 16,
    marginLeft: 20,
    alignSelf: "center",
    color: Colors.error,
  },
  button: {
    width: 30,
    height: 40,
    justifyContent: "center",
  },
});

export default HeaderLanguage;
