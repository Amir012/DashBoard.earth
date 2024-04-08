import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ArrowCircleRight from "../../../../assets/svg/ArrowCircleRight.svg";
import CheckboxCircle from "../../../../assets/svg/CheckboxCircle.svg";
import AddCircleRight from "../../../../assets/svg/AddCircleRight.svg"
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
interface Props {
  completed: boolean;
  titleText: string;
  subTitleText: string;
  CompostActionIcon?: any;
  CompletedStateTitle?: string;
  CompletedStateText?: string;
  loading?:any;
  onPress?: () => void;
  TrackingTooltipState?:boolean;
}

const TrackStackButton = ({
  TrackingTooltipState,
  completed,
  titleText,
  subTitleText,
  CompletedStateTitle,
  CompletedStateText,
  CompostActionIcon,
  loading,
  onPress,
}: Props) => {
  return completed ? (
    <View style={styles.completedButton}>
      <View style={styles.buttonBody}>
        <View style={styles.descriptionCompletion}>
          <View>
            <Text style={styles.title} numberOfLines={1}>
              {titleText}
            </Text>
            <Text style={styles.subTitle} numberOfLines={2}>
              {CompletedStateText}
            </Text>
          </View>
        </View>
        <View style={styles.rightActioncompletion}>
          <View style={styles.arrow}>
            <CheckboxCircle />
          </View>
        </View>
      </View>
    </View>
  ) : (
    <LinearGradient
      style={styles.actionButton}
      start={{ x: 0, y: 0 }}
      colors={["#89c6b4", "#a3dbf4"]}
      end={{ x: 1, y: 0 }}
    >
      <TouchableOpacity onPress={onPress}  style={styles.buttonBody} disabled={loading&&true||TrackingTooltipState}>
        <View style={styles.description}>
          <View>
            <Text style={styles.title} numberOfLines={1}>
              {titleText}
            </Text>
            <Text style={styles.subTitle} numberOfLines={2}>
              {subTitleText}
            </Text>
          </View>
        </View>
        <View style={styles.rightAction}>
          <View style={styles.arrow}>
            {loading?<ActivityIndicator  color={Colors.boldGreenGround} size="small"style={{ flex: 1 }}/>:CompostActionIcon ?<AddCircleRight style={{margin:4}}/>:<ArrowCircleRight />}
          </View>
        </View>
      </TouchableOpacity>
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
    width: "99.5%",
    borderRadius: 8,
    flexDirection: "row",
    borderWidth: 3,
    borderColor: "#8DC9BC",
    marginHorizontal:1,
    borderStyle: "dashed",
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
  rightActioncompletion: {
    padding: 5,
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
  descriptionCompletion: {
    justifyContent: "center",
    paddingLeft: 9,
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
});
