import React from "react";

import { StyleSheet, View } from "react-native";
import { Card, ProgressBar } from "react-native-paper";

import StarPoint from "assets/svg/StarPoint.svg";
import StreakFlat from "assets/svg/StreakFlat.svg";
import { Chip } from "components/Chip";
import { HelmPrimaryButton } from "components/HelmPrimaryButton";
import Colors from "constants/Colors";
import { SocialTruth } from "./SocialTruth";

const truths = [
  {
    avatarUrl: null,
    action: "Reilly V. just composted!",
  },
];

export function AvatarLevel({
  name,
  streak,
  stars,
  progress,
}: {
  name: string;
  streak: number;
  stars: number;
  progress: number;
}) {
  const [truth] = React.useState(() => {
    const pick = Math.floor(Math.random() * truths.length);
    return truths[pick];
  });

  return (
    <Card style={styles.card} elevation={1} mode="elevated">
      <Card.Title
        title={name}
        titleStyle={styles.title}
        right={() => {
          return (
            <View style={styles.chips}>
              <Chip
                text={stars}
                icon={<StarPoint />}
                accessibilityLabel={`${stars} stars earned`}
              />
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
        <HelmPrimaryButton titleText="Track an action!" onPress={() => {}} />
        <SocialTruth avatarUrl={truth.avatarUrl} action={truth.action} />
      </Card.Content>
    </Card>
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
