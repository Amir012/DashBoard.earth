import { SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native";

import Colors from "constants/Colors";
import SmallCabbyVector from "../images/SmallCabbyVector.svg";
import Typography from "constants/Typography";
import PrimaryButton from "./PrimaryButton";
import RewardContainer from "../Home/components/RewardContainer";
import { PrizeCardDescription } from "./PrizeCardDescription";

type Props = {
  heading: string;
  count: number;
  prizeCardTitle: string;
  prizeCardDescription: string;
  buttonText: string;
  onPress: () => void;
};

export function NiceWork({
  heading,
  count,
  prizeCardTitle,
  prizeCardDescription,
  buttonText,
  onPress,
}: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      <StatusBar backgroundColor={Colors.cream} barStyle="dark-content" />
      <View style={styles.container}>
        <SmallCabbyVector style={{ alignSelf: "center" }} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <Text style={styles.heading} numberOfLines={1}>
          {heading}
        </Text>
        <RewardContainer count={count} rewardStyle={styles.reward} />
        <View style={styles.card}>
          <PrizeCardDescription
            title={prizeCardTitle}
            description={prizeCardDescription}
          />
        </View>
      </View>
      <View style={styles.action}>
        <PrimaryButton titleText={buttonText} onPress={onPress} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    marginTop: 24,
  },
  container: { height: "55%", width: "100%", justifyContent: "center" },
  heading: {
    ...Typography.giloryExtraBold_48_line48,
    letterSpacing: -3,
  },
  reward: {
    backgroundColor: Colors.white,
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 55,
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  action: {
    bottom: "0%",
    alignItems: "center",
    paddingHorizontal: 16,
    justifyContent: "center",
  },
});
