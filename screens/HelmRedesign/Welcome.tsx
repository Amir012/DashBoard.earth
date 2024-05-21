import Colors from "constants/Colors";
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native";
import SmallCabbyVector from "../../screens/HelmRedesign/images/SmallCabbyVector.svg";
import StarIcon from "assets/svg/StarIcon.svg";
import Typography from "constants/Typography";
import PrimaryButton from "../../screens/HelmRedesign/components/PrimaryButton";
import CustomHeader from "./Onboarding/Components/HeaderComponent";
interface Props {
  Heading?: string;
  count?: number;
  BodyText?: string;
}

const WelcomeScreen: React.FC<Props> = ({
  Heading,
  count,
  BodyText,
}) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
       <StatusBar backgroundColor={Colors.cream} barStyle="dark-content" />
      <View style={styles.container}>
        <SmallCabbyVector style={{ alignSelf: "center" }} />
      </View>
      <View style={{ flex: 1, paddingHorizontal: 28 }}>
        <Text style={styles.heading} numberOfLines={1}>{Heading}</Text>
        <View style={styles.sub_Container}>
          <View style={styles.reward}>
            <Text style={styles.count}>{count}</Text>
            <StarIcon height={24} width={24} />
          </View>
        </View>
        <Text style={styles.bodyText} numberOfLines={4}>{BodyText}</Text>
      </View>
      <View style={styles.action}>
        <PrimaryButton titleText="Open" onPress={() => {}} loading={false} />
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
const styles = StyleSheet.create({
  container: { height: "55%", width: "100%", justifyContent: "center" },
  heading: {
    ...Typography.giloryExtraBold_48_line48,
    letterSpacing: -3,
  },
  sub_Container: {
    borderTopWidth: 1,
    borderColor: "#F2F1EF",
    flexDirection: "row",
    paddingTop: 14,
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
  ticketsText: {
    color: Colors.black,
    ...Typography.gilorysemi_15_line18,
  },
  count: {
    paddingTop: 4,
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
