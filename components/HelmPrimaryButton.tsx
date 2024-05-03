import Colors from "constants/Colors";
import Typography from "constants/Typography";
import Button from "./Button";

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
      style={{
        backgroundColor: Colors.newGreenColor,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
        paddingHorizontal: 20,
        paddingVertical: 22,
        height: "auto",
      }}
      labelStyle={{
        color: Colors.white,
        ...Typography.Actiontitles,
      }}
      disabled={disable}
      label={titleText}
    />
  );
}
