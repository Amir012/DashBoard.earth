import React from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  Dimensions,
} from "react-native";

interface Props {
  rightAction?: React.ReactNode;
  leftAction?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

const CompostHeader: React.FC<Props> = ({
  leftAction,
  rightAction,
  containerStyle,
}) => {

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.actionRow}>
        <View style={styles.leftAction}>{leftAction}</View>
        <View style={styles.rightAction}>{rightAction}</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 10,
    width: '100%'
  },
  actionRow: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-between",
  },
  leftAction: { paddingLeft: 5 },
  rightAction: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 8,
  },
  backButton: {
    paddingHorizontal: 15,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  titleText: {
    textAlign: "center",
    textTransform: "capitalize",
  },
  placeholder: {
    height: 25,
    width: 25,
  },
});

export default CompostHeader;
