import React from "react";

import { View, Text, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import StarIcon from "assets/svg/StarIcon.svg";
import Typography from "constants/Typography";
import NextButton from "components/NextButton";

type Props = {
  title?: string;
  description?: string;
  ticketText?: string;
  count?: string;
  onPress: () => void;
  ContainerStyle?:any;
};

export function PrizeCard({
  title,
  description,
  ticketText,
  count,
  onPress,
  ContainerStyle,
}: Props) {
  return (
    <View style={styles.Main_Container}>
      <View style={{ flexDirection: "row" }}>
        <View style={{ flexDirection: "column" }}>
          <Text style={styles.heading} numberOfLines={1}>
            {title}
          </Text>
          <Text style={ContainerStyle?ContainerStyle:styles.desc} numberOfLines={3}>
            {description}
          </Text>
        </View>
      {ticketText &&  <View style={styles.arrowContainer}>
          <NextButton
            ContainerStyle={styles.ArrowIcon}
            IconStyle={styles.NextArrow}
            onPress={onPress}
          />
        </View>}
      </View>
     {ticketText && <View style={styles.sub_Container}>
        <Text style={styles.ticketsText}>{ticketText}</Text>
        <View style={styles.reward}>
          <Text style={styles.count}>{count}</Text>
          <StarIcon />
        </View>
      </View>}
    </View>
  );
}

const styles = StyleSheet.create({
  Main_Container: {
    width: 351,
    borderRadius: 20,
    backgroundColor: Colors.fff_white,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    alignSelf: "center",
  },
  NextArrow: {
    flex: 1,
    color: Colors.fff_white,
    justifyContent: "center",
    alignSelf: "center",
  },
  arrowContainer: {
    flex: 1,
    marginTop: -15,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  heading: {
    color: Colors.black,
    opacity: 0.4,
    paddingBottom: 8,
    ...Typography.gilorysemi_12_line14,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  desc: {
    color: Colors.black,
    paddingBottom: 16,
    alignSelf: "stretch",
    width: "100%",
    ...Typography.giloryExtraBold_16_line19,
  },
  ArrowIcon: {
    backgroundColor: Colors.DeepGreen,
    height: 28,
    width: 28,
    borderRadius: 63,
    marginLeft: 8,
  },
  sub_Container: {
    borderTopWidth: 1,
    borderColor: "#F2F1EF",
    flexDirection: "row",
    paddingTop: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },
  reward: {
    paddingHorizontal: 10,
    backgroundColor: "#F2F1EF",
    paddingVertical: 5,
    borderRadius: 55,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
  },
  ticketsText: {
    color: Colors.black,
    ...Typography.gilorysemi_15_line18,
  },
  count: {
    paddingTop: 4,
    paddingRight: 4,
    color: Colors.black,
    ...Typography.giloryHavey_15_line1245,
  },
});
