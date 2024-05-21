import React from "react";
import { View, Text, StyleSheet } from "react-native";
import StarIcon from "assets/svg/StarIcon.svg";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

interface Props {
  count?: number;
  rewardStyle?:any;
}

const RewardContainer: React.FC<Props> = ({ count,rewardStyle }) => {
  return (
    <View style={styles.subContainer}>
      <View style={rewardStyle?rewardStyle:styles.reward}>
        <Text style={styles.count}>{count}</Text>
        <StarIcon height={24} width={24} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  subContainer: {
    borderTopWidth: 1,
    borderColor: "#F2F1EF",
    flexDirection: "row",
    paddingTop: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },
  reward: {
    backgroundColor: Colors.white,
    height: 40,
    paddingHorizontal: 13,
    borderRadius: 55,
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  count: {
    paddingTop: 8,
    paddingRight: 4,
    color: Colors.black,
    ...Typography.gilroyhavey_25_line20,
  },
});

export default RewardContainer;
