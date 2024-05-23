import React from "react";

import { StyleSheet, Text, View } from "react-native";

import StarIcon from "assets/svg/StarIcon.svg";
import NextButton from "components/NextButton";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { PrizeCardDescription } from "./PrizeCardDescription";

type Props = {
  title?: string;
  description?: string;
  ticketText?: string;
  count?: string;
  onPress: () => void;
};

export function PrizeCard({
  title,
  description,
  ticketText,
  count,
  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View style={{ flex: 1 }}>
          <PrizeCardDescription title={title} description={description} />
        </View>
        <View style={styles.arrowContainer}>
          <NextButton
            ContainerStyle={styles.ArrowIcon}
            IconStyle={styles.nextArrow}
            onPress={onPress}
          />
        </View>
      </View>
      <View style={styles.sub_Container}>
        <Text style={styles.ticketsText}>{ticketText}</Text>
        <View style={styles.reward}>
          <Text style={styles.count}>{count}</Text>
          <StarIcon />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 351,
    borderRadius: 20,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    alignSelf: "center",
  },
  nextArrow: {
    flex: 1,
    color: Colors.white,
    justifyContent: "center",
    alignSelf: "center",
  },
  arrowContainer: {
    justifyContent: "center",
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
