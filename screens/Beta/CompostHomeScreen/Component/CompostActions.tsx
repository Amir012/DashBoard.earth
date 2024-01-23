import React from "react";
import { View, StyleSheet } from "react-native";
import CompostAction from "./CompostAction";

interface Props {
  onPressCompostAction: () => void;
  onPressEWasteAction: () => void;
  titleCompostText: string;
  descriptionCompostText: string;
  titleEWasteText: string;
  descriptionEWasteText: string;
}

const CompostActions: React.FC<Props> = ({
  onPressCompostAction,
  onPressEWasteAction,
  titleCompostText,
  descriptionCompostText,
  titleEWasteText,
  descriptionEWasteText,
}) => {
  return (
    <View
      style={styles.container}
    >
      <CompostAction
        onPressAction={onPressCompostAction}
        titleText={titleCompostText}
        descriptionText={descriptionCompostText}
      />
      <CompostAction
        onPressAction={onPressEWasteAction}
        titleText={titleEWasteText}
        descriptionText={descriptionEWasteText}
      />
    </View>
  );
};

export default CompostActions;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 20,
    width: "100%",
    marginTop: 28,
    justifyContent: "space-between",
  },
})