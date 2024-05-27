import React from "react";

import { StyleSheet, Text, View } from "react-native";

import OrderedList from "components/OrderList";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { BottomSheet } from "./BottomSheet";
import { BottomSheetProps } from "./types";

type Props = {
  headingText: string;
  description: string;
  listHeading: string;
  listItems: string[];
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
  listItems,
}: BottomSheetProps & Props) {
  return (
    <BottomSheet
      index={index}
      bottomSheetRef={bottomSheetRef}
      snapPoints={["30%", "40%", "50%"]}
    >
      <View style={styles.container}>
        <View style={styles.prizeContainer}>
          <Text style={styles.heading}>{headingText}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <View style={{ marginTop: 30 }}>
          <Text style={styles.listHeading}>{listHeading}</Text>
          <OrderedList items={listItems} NumberStyle={true} />
        </View>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 10,
  },
  prizeContainer: {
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
    textTransform: "uppercase",
  },
  description: {
    ...Typography.giloryExtraBold_16_line19,
    width: "89%",
    marginTop: 7,
  },
  listHeading: {
    ...Typography.giloryGilroyHeavy_18_line162,
  },
});
