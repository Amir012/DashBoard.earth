import Colors from "constants/Colors";
import Typography from "constants/Typography";
import Button from "./Button";
import { FC } from "react";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?:any
}

const PrimaryButton: FC<Props> = ({ titleText, onPress,disable }) => {
  return (
    <Button
      onPress={onPress}
      style={{
        flex: 1,
        ...Typography.gilroy_medium,
        backgroundColor: Colors.primaryGround900,
        maxHeight: 56,
        width: "100%",
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center",
      }}
      labelStyle={{
        color: Colors.white,
        ...Typography.Actiontitles,
      }}
      disabled={disable}
      label={titleText}
    />
  );
};

export default PrimaryButton;
