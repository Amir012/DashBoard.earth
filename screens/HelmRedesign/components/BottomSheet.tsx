import React from "react";

import GorhamBottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { StyleSheet, Text, View } from "react-native";

import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { BottomSheetProps } from "./types";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { analyticsService } from "services/analytics";

export function useBottomSheet() {
  const ref = React.useRef<GorhamBottomSheet>(null);
  const [sheetIndex, setSheetIndex] = React.useState(-1);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const openSheet = React.useCallback((value:string,actionSheet:boolean) => {
    if(actionSheet){
      const eventName = "actions_viewed";
      const eventValues = {
        weekly_prize: LanguageTranslation("REWARDS_PRIZE_DESCRIPTION", language),
        tap_location:value
      };
      analyticsService.track({
        event: eventName,
        eventProperties: eventValues,
        userId: loggedInUserId,
      });
    }
    else{
      analyticsService.track({
        event: value,
        userId: loggedInUserId,
      });
    }
    ref.current?.expand();
    setSheetIndex(2);
  }, [ref.current]);

  return {
    ref,
    openSheet,
    sheetIndex,
  };
}

/**
 * Arguments are supplied by `import { useBottomSheet } from "screens/HelmRedesign/components/BottomSheet"`
 */
export function BottomSheet({
  index,
  bottomSheetRef,
  snapPoints = ["35%", "50%", "70%"],
  headingText,
  description,
  style,
  children,
}: BottomSheetProps & { children: React.ReactNode }) {
  const renderBackdrop = React.useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={0}
        appearsOnIndex={
          Array.isArray(snapPoints) && snapPoints.length > 0
            ? snapPoints.length - 1
            : 0
        }
      />
    ),
    []
  );

  return (
    <GorhamBottomSheet
      index={index}
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      enableOverDrag={false}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={styles.handlebar}
      backgroundStyle={style}
    >
      <BottomSheetScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
        }}
      >
        <View style={styles.container}>
          {(headingText != null || description != null) && (
            <View style={styles.textContainer}>
              {headingText != null && (
                <Text style={styles.heading}>{headingText}</Text>
              )}
              {description != null && (
                <Text style={styles.description}>{description}</Text>
              )}
            </View>
          )}
          <View style={{ marginTop: 30 }}>{children}</View>
        </View>
      </BottomSheetScrollView>
    </GorhamBottomSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  handlebar: {
    backgroundColor: "#0000001A",
    width: 54,
    height: 7,
  },
  textContainer: {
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
  description: {
    ...Typography.giloryExtraBold_16_line19,
    width: "89%",
    marginTop: 7,
  },
});
