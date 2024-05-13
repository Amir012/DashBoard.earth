import React from "react";
import { View, StyleSheet, Text } from "react-native";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import OrderedList from "components/OrderList";
interface Props {
  index: any;
  bottomSheetRef: any;
  snapPoints: any;
  renderBackdrop: any;
  HeadingText: any;
  Desc: any;
  ListHeading: any;
}
const OrderListBottomSheet: React.FC<Props> = ({
  index,
  bottomSheetRef,
  snapPoints,
  renderBackdrop,
  HeadingText,
  Desc,
  ListHeading,
}) => {
  const listItems = [
    "Log your climate actions every day to earn tickets.",
    "The more tickets you have, the greater your chances of winning.",
    "Each week, the lucky winner will receive an email to verify their action and claim their prize.",
    "Your prize entries will reset each Monday, but your overall progress will be saved!",
  ];
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheet
        index={index}
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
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
              <Text style={styles.heading}>{HeadingText}</Text>
              <Text style={styles.desc}>{Desc}</Text>
            </View>
            <View style={{ marginTop: 30 }}>
              <Text style={styles.ListHeading}>{ListHeading}</Text>
              <OrderedList items={listItems} NumberStyle={true}/>
            </View>
          </View>
        </BottomSheetScrollView>
      </BottomSheet>
    </GestureHandlerRootView>
  );
};
export default OrderListBottomSheet;
const styles = StyleSheet.create({
  main_Container: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  Indicator_Bar: { 
    backgroundColor: "#0000001A",
     width: 54,
      height: 7
  },
  Box_Container: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: Colors.cream,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 24,
    backgroundColor:Colors.cream
  },
  heading: {
    ...Typography.gilorysemi_12_line14,
    letterSpacing:1.5,
  },
  desc: {
    ...Typography.giloryExtraBold_16_line19,
    paddingTop: 12,
  },
  ListHeading: {
    ...Typography.giloryGilroyHeavy_18_line162,
  },
});
