import React, { FC } from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
  icon: React.ReactNode;
}

const PrimaryIconButton: FC<Props> = ({
  titleText,
  icon,
  onPress,
  disable,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      disabled={disable}
      onPress={onPress}
    >

      <View style={styles.title}>
        <Text
          style={styles.titleText}
        >
          {titleText}
        </Text>
      </View>
      <View style={styles.icon}>
        {icon}
      </View> 
    </TouchableOpacity>
  );
};

export default PrimaryIconButton;

const styles = StyleSheet.create({
  titleText: {
    fontFamily: "gilroy-extrabold",
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 20.4,
    fontWeight: "800",
  },
  title: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    paddingHorizontal: 20,
    position: 'absolute',
    left: 0,
  },
  container: {
    width: "100%",
    height: 68,
    backgroundColor: "#1A3E14",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
})