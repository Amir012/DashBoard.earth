import React from "react";

import { StyleSheet, View } from "react-native";
import { Card, ProgressBar } from "react-native-paper";

import StreakFlat from "assets/svg/StreakFlat.svg";
import { Chip } from "components/Chip";
import { HelmPrimaryButton } from "screens/HelmRedesign/components/HelmPrimaryButton";
import Colors from "constants/Colors";
import { SocialProof } from "./SocialProof";

type Props = {
  name: string;
  streak: number;
  progress: number;
  socialProof: {
    detail: string;
    profilePictureUrl?: string | null;
    userName: string;
  };
  trackOnPress: () => void;
  buttonText?: string;
};

export function AvatarLevel({
  name,
  streak,
  progress,
  socialProof,
  trackOnPress,
  buttonText = "Track an action!",
}: Props) {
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
          <HelmPrimaryButton titleText={buttonText} onPress={trackOnPress} />
          <SocialProof
            detail={socialProof.detail}
            profilePicture={socialProof.profilePictureUrl}
            userName={socialProof.userName}
          />
        </Card.Content>
      </Card>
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
