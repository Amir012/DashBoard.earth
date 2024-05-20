import React from "react";

import { StyleSheet } from "react-native";

import Colors from "constants/Colors";
import { BottomSheet } from "./BottomSheet";
import { TrackActionSection } from "./TrackActionSection";
import { BottomSheetProps, TrackSection } from "./types";

/**
 * Arguments are supplied by `import { useBottomSheet } from "screens/HelmRedesign/components/BottomSheet"`
 */
export function TrackActionSheet({
  index,
  bottomSheetRef,
  sections,
}: BottomSheetProps & { sections: TrackSection[] }) {
  return (
    <BottomSheet
      index={index}
      bottomSheetRef={bottomSheetRef}
      style={styles.sheet}
    >
      {sections.map((section) => (
        <TrackActionSection
          key={section.sectionTitle}
          sectionTitle={section.sectionTitle}
          items={section.items}
        />
      ))}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Colors.cream,
  },
});
