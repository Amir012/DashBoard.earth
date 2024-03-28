import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from "react-native";
import CheckboxCircle from "../../../../assets/svg/CheckboxCircle.svg";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";
import Typography from "constants/Typography";
import ArrowCircleRight from "../../../../assets/svg/ArrowCircleRight.svg";
import AddCircleRight from "../../../../assets/svg/AddCircleRight.svg"
interface Props {
  completed: boolean;
  titleText: string;
  subTitleText: string;
  CompostActionIcon?: any;
  CompletedStateText?: string;
  loading?: any;
  onPress?: () => void;
  callToAction?:string;
  TrackingTooltipState?:boolean;
}

const OneTimeActionButton = ({
  completed,
  titleText,
  subTitleText,
  CompletedStateText,
  CompostActionIcon,
  loading,
  callToAction,
  TrackingTooltipState,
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
        <View style={[styles.rightActioncompletion]}>
          <View style={[styles.arrow,{justifyContent:'center',alignItems:'center'}]}>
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
      <View style={{ flex: 1, alignSelf: "center" }}>
        <Pressable
          style={styles.buttonBody}
          disabled={TrackingTooltipState}
          onPress={onPress}
        >
          <View style={styles.description}>
            <View>
              <Text style={styles.title} numberOfLines={2}>
                {titleText}
              </Text>
              <Text style={styles.subTitle} numberOfLines={2}>
                {subTitleText}
              </Text>
            </View>
          </View>
          <View style={styles.rightAction}>
            <View style={styles.container}>
            {loading?<ActivityIndicator  color={Colors.boldGreenGround} size="small"style={{ flex: 1 }}/>:CompostActionIcon ?<AddCircleRight style={{margin:4}}/>:<ArrowCircleRight />}
            </View>
          </View>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

export default OneTimeActionButton;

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
    marginHorizontal: 1,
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
    flex:1,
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
    // flex: 1,
    backgroundColor: Colors.fff_white,
    height: "95%",
    width: "99%",
    alignSelf: "center",
    borderRadius: 7,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  container: {
    alignItems: "center",
  },
  radioButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  radioButton: {
    alignItems: "center",
  },
  selected: {
    // Style for selected radio button
  },
  circle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    borderWidth: 0.7,
    borderColor: Colors.primaryGround900,
    marginBottom: 3,
  },
  radioButtonText: {
    ...Typography.gilorybold_14_line18,
    color: Colors.primaryGround900, 
  },
});
