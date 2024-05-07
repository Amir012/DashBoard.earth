import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { HelmPrimaryButton } from "components/HelmPrimaryButton";
import Colors from "constants/Colors";
import { DateHeader } from "./components/DateHeader";
import { Earnings } from "./components/Earnings";
import { EarningsList } from "./components/EarningsList";
import { EarningsItemType } from "./components/types";

export function GraduatingScreen({
  imageSource,
  stars,
  earnings,
  avatarName,
  levelUpMessage = " is graduating and you’re ready for a new level!",
}: {
  imageSource: ImageSourcePropType;
  stars: number;
  earnings: EarningsItemType[];
  avatarName: string;
  levelUpMessage?: string;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <DateHeader />
        <View style={styles.imageContainer}>
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </View>
      <View style={styles.bottomSection}>
        <View style={styles.earningsContainer}>
          <Text style={styles.bottomHeader}>
            {avatarName}
            {levelUpMessage}
          </Text>
          <Earnings stars={stars} />
          <EarningsList earnings={earnings} />
        </View>
        <View style={styles.buttonContainer}>
          <HelmPrimaryButton onPress={() => {}} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    height: "100%",
    display: "flex",
  },
  container: {
    flex: 1,
  },
  topSection: {
    flexBasis: "40%",
  },
  imageContainer: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    display: "flex",
    justifyContent: "center",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  image: {
    width: "100%",
    top: 120,
  },
  bottomSection: {
    flexBasis: "60%",
    backgroundColor: Colors.cream,
    paddingTop: 14,
    display: "flex",
    justifyContent: "space-between",
  },
  earningsContainer: {
    paddingHorizontal: 30,
  },
  bottomHeader: {
    fontFamily: "gilroy-extrabold",
    fontSize: 32,
    lineHeight: 32,
    fontWeight: "800",
    color: Colors.black,
  },
});
