// StreakCounter.js
import React from "react";
import { View, Text } from "react-native";
import Streak from "../assets/svg/Streak.svg";
import { StyleSheet } from "react-native";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Plant from "../assets/svg/PottedPlant.svg";

interface Props {
  currentStreak: any;
  streakText?: any;
  reward?: any;
  eWasteCompleted?: boolean;
}

const StreakCounter: React.FC<Props> = ({
  currentStreak,
  streakText,
  reward,
  eWasteCompleted,
}) => {
  const hasStreak = !eWasteCompleted && currentStreak;
  
  return (
    <View style={{ flexDirection: "row" }}>
      {parseInt(hasStreak) > 0 && (
        <View style={styles.leftBadge}>
          <View style={styles.spout_view}>
            <Streak />
            <Text style={styles.sprout_text}>
              {currentStreak ? `${currentStreak} ${streakText}` : ""}
            </Text>
          </View>
        </View>
      )}
      <View style={styles.spout_view}>
        <Plant />
        <Text style={styles.sprout_text}>{reward}</Text>
      </View>
    </View>
  );
};

export default StreakCounter;
const styles = StyleSheet.create({
  leftBadge: {
    paddingRight: 4,
  },

  spout_view: {
    flexDirection: "row",
    paddingHorizontal: 10,
    height: 34,
    borderWidth: 1.24,
    borderRadius: 100,
    justifyContent: "center",
    borderColor: "#EEEFEF",
    alignItems: "center",
  },
  sprout_text: {
    ...Typography.sprout_Text,
    color: Colors.primaryGround900,
    paddingLeft: 10,
  },
});
