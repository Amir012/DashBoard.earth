import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ArrowCircleRight from "../../../../assets/svg/ArrowCircleRight.svg";
import CheckboxCircle from "../../../../assets/svg/CheckboxCircle.svg";

interface TrackStackBodyProps {
    onPress: () => void;
    titleText: string;
    subTitleText: string;
    icon: React.ReactNode;
}

const TrackStackBody = ({ onPress, titleText, subTitleText, icon }: TrackStackBodyProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.buttonBody}
    >
      <View style={styles.description}>
        <View>
          <Text
            style={styles.title}
          >
            {titleText}
          </Text>
          <Text
            style={styles.subTitle}
          >
            {subTitleText}
          </Text>
        </View>
      </View>
      <View style={styles.rightAction}>
        <View
          style={styles.arrow}
        >
          {icon}
        </View>
      </View>
    </TouchableOpacity>
  );
};

interface Props {
    completed: boolean;
    titleText: string;
    subTitleText: string;
    onPress: () => void;
}

const TrackStackButton = ({ completed, titleText, subTitleText, onPress }: Props) => {
  return completed ? (
    <View
      style={styles.completedButton}
    >
      <TrackStackBody
        onPress={onPress}
        titleText={titleText}
        subTitleText={subTitleText}
        icon={<CheckboxCircle />}
      />
    </View>
  ) : (
    <LinearGradient
      style={styles.actionButton}
      start={{ x: 0, y: 0 }}
      colors={["#89c6b4", "#a3dbf4"]}
      end={{ x: 1, y: 0 }}
    >
      <TrackStackBody
        onPress={onPress}
        titleText={titleText}
        subTitleText={subTitleText}
        icon={<ArrowCircleRight />}
      />
    </LinearGradient>
  );
};

export default TrackStackButton;

const styles = StyleSheet.create({
  actionButton: {
    height: 63,
    width: "100%",
    borderRadius: 8,
    flexDirection: "row",
  },
  completedButton: {
    height: 63,
    width: "100%",
    borderRadius: 8,
    flexDirection: "row",
    borderWidth: 3,
    borderColor: "#8DC9BC",
    borderStyle: 'dashed',
  },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 50,
  },
  rightAction: {
    padding: 12,
    justifyContent: "center",
  },
  subTitle: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    fontFamily: "gilroy-medium",
    color: "#253837",
  },
  description: {
    justifyContent: "center",
    paddingLeft: 12,
  },
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
    color: "#253837",
  },
  buttonBody: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
})