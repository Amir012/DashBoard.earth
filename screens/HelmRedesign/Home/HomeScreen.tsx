import React from "react";

import { Text, View, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import { AvatarLevel } from "./components/AvatarLevel";
import { AvatarPortrait } from "./components/AvatarPortrait";
import { PrizeCard } from "../components/PrizeCard";
import { PrizeCardBottomSheet } from "../components/PrizeCardBottomSheet";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";

export function HomeScreen() {
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const bottomSheetRef = React.useRef<BottomSheet>(null);

  const handleOpenBottomSheet = React.useCallback(() => {
    console.log("Opening bottom sheet");
    bottomSheetRef.current?.expand();
    setBottomSheetIndex(2);
  }, [bottomSheetRef.current]);

  const renderBackdrop = React.useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={1}
        appearsOnIndex={2}
      />
    ),
    []
  );

  return (
    <>
      <View style={styles.container}>
        <View style={styles.upperSection}>
          <View style={styles.prizeContainer}>
            <PrizeCard
              title={"This Week's PRIZE"}
              description={
                "Win a $100 Farmer’s Market\nGift Certificate eat green and enjoy\nbeing outside, keep talking to see w.."
              }
              ticketText={"My Tickets"}
              onPress={() => handleOpenBottomSheet()}
              count={"13"}
            />
          </View>
          <Text style={styles.header}>Hello there.</Text>
        </View>
        <View style={styles.lowerSection}>
          <AvatarPortrait />
          <AvatarLevel name={"Cabby"} streak={7} stars={35} progress={0.3} />
        </View>
      </View>
      <PrizeCardBottomSheet
        index={bottomSheetIndex}
        bottomSheetRef={bottomSheetRef}
        renderBackdrop={renderBackdrop}
        headingText="This Week’s Prize"
        description="Win a $100 Farmer’s Market\nGift Certificate eat green and enjoy being out side"
        listHeading="How It Works"
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    fontSize: 67,
    color: Colors.newGreenColor,
    fontFamily: "Gilroy-Heavy",
    lineHeight: 71,
    fontWeight: "900",
    paddingVertical: 12,
  },
  prizeContainer: {},
  upperSection: {},
  lowerSection: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    flex: 1,
    justifyContent: "space-between",
  },
});
