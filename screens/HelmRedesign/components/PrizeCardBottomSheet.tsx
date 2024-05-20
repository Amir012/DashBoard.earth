import React from "react";

import { StyleSheet, Text, View } from "react-native";

import OrderedList from "components/OrderList";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { BottomSheet } from "./BottomSheet";
import { BottomSheetProps } from "./types";

const listItems = [
  "Log your climate actions every day to earn tickets.",
  "The more tickets you have, the greater your chances of winning.",
  "Each week, the lucky winner will receive an email to verify their action and claim their prize.",
  "Your prize entries will reset each Monday, but your overall progress will be saved!",
];

type Props = {
  headingText: string;
  description: string;
  listHeading: string;
};

/**
 * Arguments are supplied by `import { useBottomSheet } from "screens/HelmRedesign/components/BottomSheet"`
 */
export function PrizeCardBottomSheet({
  index,
  bottomSheetRef,
  headingText,
  description,
  listHeading,
}: BottomSheetProps & Props) {
  return (
    <BottomSheet index={index} bottomSheetRef={bottomSheetRef}>
      <View style={styles.main_Container}>
        <View style={styles.Box_Container}>
          <Text style={styles.heading}>{headingText}</Text>
          <Text style={styles.desc}>{description}</Text>
        </View>
        <View style={{ marginTop: 30 }}>
          <Text style={styles.ListHeading}>{listHeading}</Text>
          <OrderedList items={listItems} NumberStyle={true} />
        </View>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  main_Container: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  Indicator_Bar: {
    backgroundColor: "#0000001A",
    width: 54,
    height: 7,
  },
  Box_Container: {
    borderWidth: 1,
    borderColor: Colors.cream,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 24,
    backgroundColor: Colors.cream,
  },
  heading: {
    ...Typography.gilorysemi_12_line14,
    color: Colors.black,
    letterSpacing: 1.5,
  },
  desc: {
    ...Typography.giloryExtraBold_16_line19,
    width: "89%",
    marginTop: 7,
  },
  ListHeading: {
    ...Typography.giloryGilroyHeavy_18_line162,
  },
});
