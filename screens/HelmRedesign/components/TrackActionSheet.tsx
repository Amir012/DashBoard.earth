import React from "react";

import { useQuery } from "@apollo/client";
import { useNavigation } from "@react-navigation/native";
import { ActivityIndicator, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import { ActionDetailsQuery } from "graphql/__generated__/apiClient2/graphql";
import { All_Track_Action } from "modules2/Actions";
import { apiClient2 } from "services/api";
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
}: BottomSheetProps & {
  sections?: TrackSection[];
}) {
  const { data, loading, refetch } = useQuery<ActionDetailsQuery>(
    All_Track_Action,
    {
      client: apiClient2,
      fetchPolicy: "no-cache",
    }
  );

  const navigation = useNavigation();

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

    const actionsArray = data?.getActionDetails ?? [];

    const trackSections = sections ?? [
      {
        sectionTitle: "Everyday Habits",
        items: actionsArray.filter((action) => action?.isRecurring),
      },
      {
        sectionTitle: "Impactful Actions",
        items: actionsArray.filter((action) => !action?.isRecurring),
      },
    ];

    return trackSections.map((section) => (
      <TrackActionSection
        key={section.sectionTitle}
        sectionTitle={section.sectionTitle}
        items={section.items}
        navigation={navigation}
        refetchActions={refetch}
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
