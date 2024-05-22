import React from "react";

import { ActivityIndicator, StyleSheet } from "react-native";
import { useQuery } from "@apollo/client";

import Colors from "constants/Colors";
import { BottomSheet } from "./BottomSheet";
import { TrackActionSection } from "./TrackActionSection";
import { BottomSheetProps, TrackSection } from "./types";
import { All_Track_Action } from "modules2/Actions";
import { apiClient2 } from "services/api";

/**
 * Arguments are supplied by `import { useBottomSheet } from "screens/HelmRedesign/components/BottomSheet"`
 */
export function TrackActionSheet({
  index,
  bottomSheetRef,
  sections,
}: BottomSheetProps & { sections?: TrackSection[] }) {
  const { data, loading } = useQuery(All_Track_Action, {
    client: apiClient2,
    fetchPolicy: "no-cache",
  });

  const comp = React.useMemo(() => {
    if (loading) {
      return (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      );
    }

    const actionsArray = data.getActionDetails;

    const trackSections: TrackSection[] = sections ?? [
      {
        sectionTitle: "Everyday Habits",
        items: actionsArray.filter((action: any) => action?.isRecurring),
      },
      {
        sectionTitle: "Impactful Actions",
        items: actionsArray.filter((action: any) => !action?.isRecurring),
      },
    ];

    return trackSections.map((section) => (
      <TrackActionSection
        key={section.sectionTitle}
        sectionTitle={section.sectionTitle}
        items={section.items}
      />
    ));
  }, [data?.getActionDetails, loading]);

  return (
    <BottomSheet
      index={index}
      bottomSheetRef={bottomSheetRef}
      style={styles.sheet}
    >
      {comp}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Colors.cream,
  },
});
