import Colors from "constants/Colors";
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native";
import SmallCabbyVector from "../images/SmallCabbyVector.svg";
import Typography from "constants/Typography";
import PrimaryButton from "./PrimaryButton";
import RewardContainer from "../Home/components/RewardContainer";
import { PrizeCard } from "./PrizeCard";
interface Props {
  Heading?: string;
  count?: number;
  BodyText?: string;
  prizecardTitle?:string;
  PrizeCardDescription?:string;
}

const NiceWorkScreen: React.FC<Props> = ({
  Heading,
  count,
  prizecardTitle,
  PrizeCardDescription,
}) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
       <StatusBar backgroundColor={Colors.cream} barStyle="dark-content" />
      <View style={styles.container}>
        <SmallCabbyVector style={{ alignSelf: "center" }} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <Text style={styles.heading} numberOfLines={1}>{Heading}</Text>
       <RewardContainer count={count} rewardStyle={styles.reward}/>
      <View style={{marginTop:20}}>
      <PrizeCard
       ContainerStyle={styles.card}
       title={prizecardTitle}
       description={PrizeCardDescription}
      />
      </View>
      </View>
      <View style={styles.action}>
        <PrimaryButton titleText="Open" onPress={() => {}} loading={false} />
      </View>
    </SafeAreaView>
  );
};

export default NiceWorkScreen;
const styles = StyleSheet.create({
  card:{
    color: Colors.black,
    alignSelf: "stretch",
    width: "100%",
    ...Typography.giloryExtraBold_16_line19,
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
  count: {
    paddingTop: 8,
    paddingRight: 4,
    color: Colors.black,
    ...Typography.gilroyhavey_25_line20,
  },
  bodyText: {
    marginTop: 14,
    ...Typography.gilorysemi_15_line18,
  },
  action: {
    bottom: "0%",
    alignItems: "center",
    paddingHorizontal: 16,
    justifyContent: "center",
  },
});
