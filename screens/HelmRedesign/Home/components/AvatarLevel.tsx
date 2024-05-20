import React from "react";

import { StyleSheet, View } from "react-native";
import { Card, ProgressBar } from "react-native-paper";

import StreakFlat from "assets/svg/StreakFlat.svg";
import { Chip } from "components/Chip";
import { HelmPrimaryButton } from "components/HelmPrimaryButton";
import Colors from "constants/Colors";
import { useBottomSheet } from "screens/HelmRedesign/components/BottomSheet";
import { TrackActionSheet } from "screens/HelmRedesign/components/TrackActionSheet";
import { TrackSection } from "screens/HelmRedesign/components/types";
import { SocialTruth } from "./SocialTruth";

const truths = [
  {
    avatarUrl: null,
    action: "Reilly V. just composted!",
  },
];

const sections: TrackSection[] = [
  {
    sectionTitle: "Everyday Habits",
    items: [
      {
        title: "Separate Food Scraps",
        tickets: 1,
      },
      {
        title: "Take car-free transport",
        tickets: 3,
      },
      {
        title: "Eat meatless meals",
        tickets: 2,
      },
    ],
  },
  {
    sectionTitle: "Impactful Actions",
    items: [
      {
        title: "Recycle old electronics",
        tickets: 50,
      },
      {
        title: "Lower your energy bill",
        tickets: 20,
      },
    ],
  },
];

export function AvatarLevel({
  name,
  streak,
  progress,
}: {
  name: string;
  streak: number;
  progress: number;
}) {
  const [truth] = React.useState(() => {
    const pick = Math.floor(Math.random() * truths.length);
    return truths[pick];
  });
  const { ref: bottomSheetRef, openSheet, sheetIndex } = useBottomSheet();

  return (
    <>
      <Card style={styles.card} elevation={1} mode="elevated">
        <Card.Title
          title={name}
          titleStyle={styles.title}
          right={() => {
            return (
              <View style={styles.chips}>
                <Chip
                  text={`${streak}d`}
                  icon={<StreakFlat />}
                  accessibilityLabel={`${streak} days streak`}
                />
              </View>
            );
          }}
        />
        <Card.Content>
          <ProgressBar
            progress={progress}
            style={styles.progressBar}
            color={Colors.impactGreen}
          />
          <HelmPrimaryButton titleText="Track an action!" onPress={openSheet} />
          <SocialTruth avatarUrl={truth.avatarUrl} action={truth.action} />
        </Card.Content>
      </Card>
      <TrackActionSheet
        index={sheetIndex}
        bottomSheetRef={bottomSheetRef}
        sections={sections}
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
  },
  title: {
    color: "#000",
    fontFamily: "gilroy-extrabold",
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
    display: "flex",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 20,
  },
  chips: {
    display: "flex",
    flexDirection: "row",
    marginRight: 20,
    justifyContent: "center",
  },
});
