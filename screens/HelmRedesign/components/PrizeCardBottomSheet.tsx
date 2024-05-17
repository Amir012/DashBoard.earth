import React from "react";

import { View, StyleSheet, Text } from "react-native";
import BottomSheet, {
  BottomSheetBackdropProps,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { SharedValue } from "react-native-reanimated";
import { BottomSheetMethods } from "@gorhom/bottom-sheet/lib/typescript/types";

import Colors from "constants/Colors";
import Typography from "constants/Typography";
import OrderedList from "components/OrderList";

type Props = {
  index?: number;
  bottomSheetRef?:
    | ((instance: BottomSheetMethods | null) => void)
    | React.RefObject<BottomSheetMethods>
    | null;
  snapPoints?:
    | (string | number)[]
    | SharedValue<(string | number)[]>
    | Readonly<(string | number)[] | SharedValue<(string | number)[]>>;
  renderBackdrop?: React.FC<BottomSheetBackdropProps> | null;
  headingText: string;
  description: string;
  listHeading: string;
};

export function PrizeCardBottomSheet({
  index,
  bottomSheetRef,
  snapPoints,
  renderBackdrop,
  headingText,
  description,
  listHeading,
}: Props) {
  const listItems = [
    "Log your climate actions every day to earn tickets.",
    "The more tickets you have, the greater your chances of winning.",
    "Each week, the lucky winner will receive an email to verify their action and claim their prize.",
    "Your prize entries will reset each Monday, but your overall progress will be saved!",
  ];

  return (
    <BottomSheet
      index={index}
      ref={bottomSheetRef}
      snapPoints={snapPoints ?? ["35%", "50%", "70%"]}
      enablePanDownToClose
      enableOverDrag={false}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={styles.Indicator_Bar}
    >
      <BottomSheetScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
        }}
      >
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
      </BottomSheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  main_Container: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  Indicator_Bar: {
    backgroundColor: "#0000001A",
    width: 54,
    height: 7,
  },
  Box_Container: {
    marginTop: 30,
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
