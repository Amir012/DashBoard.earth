import { StyleSheet } from "react-native";

import Colors from "constants/Colors";
import Typography from "constants/Typography";
import Button from "../../../components/Button";

export function HelmPrimaryButton({
  titleText = "Done",
  onPress,
  disable,
}: {
  titleText?: string;
  onPress: () => void;
  disable?: boolean;
}) {
  return (
    <Button
      onPress={onPress}
      type="freeform"
      style={styles.button}
      labelStyle={{
        color: Colors.white,
        ...Typography.Actiontitles,
      }}
      disabled={disable}
      label={titleText}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.newGreenColor,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 22,
    height: "auto",
  },
});
