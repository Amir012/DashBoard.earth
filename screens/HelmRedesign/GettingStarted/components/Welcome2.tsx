import { View, Text, StyleSheet } from "react-native";
import PrimaryButton from "../../../../screens/HelmRedesign/components/PrimaryButton";
import ActivityStar from "../../../../assets/svg/ActivityStar.svg";
import ActivityStarBadge from "../../../../assets/svg/ActivityStarBadge.svg";
import GlobeLogo from "../../components/GlobeLogo";
import ProgressDotSlider from "./ProgressDotSlider";
import StarBadge from "./StarBadge";

interface Props {
  badgeValue1?: string;
  badgeValue2?: string;
  continueButtonText: string;
  titleText: string;
  subTitleText: string;
  onContinue: () => void;
}

const Welcome2 = ({
  badgeValue1,
  badgeValue2,
  continueButtonText,
  titleText,
  subTitleText,
  onContinue,
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.logo}>
          <GlobeLogo />
        </View>
        <View style={styles.badges}>
          <View style={styles.badgeItems}>
            {badgeValue1 && (
              <View style={styles.leftBadge}>
                <StarBadge text={badgeValue1} icon={<ActivityStar />} />
              </View>
            )}
            {badgeValue2 && (
              <StarBadge text={badgeValue2} icon={<ActivityStarBadge />} />
            )}
          </View>
        </View>
        <View style={styles.title}>
          <View>
            <Text style={styles.titleText}>{titleText}</Text>
          </View>
          <View style={styles.subTitle}>
            <Text style={styles.subTitleText}>{subTitleText}</Text>
          </View>
        </View>
      </View>
      <ProgressDotSlider numItems={2} selectedItem={1} />
      <View style={styles.button}>
        <PrimaryButton onPress={onContinue} titleText={continueButtonText} />
      </View>
    </View>
  );
};

export default Welcome2;

const styles = StyleSheet.create({
  leftBadge: {
    paddingRight: 16,
  },
  badgeItems: {
    flexDirection: "row",
  },
  badges: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 15,
  },
  subTitleText: {
    fontFamily: "gilroy-medium",
    fontSize: 20,
    fontWeight: "500",
    lineHeight: 22,
    textAlign: "center",
  },
  subTitle: {
    paddingTop: 20,
    width: 300,
  },
  titleText: {
    fontFamily: "gilroy-extrabold",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 26.4,
    textAlign: 'center',
  },
  title: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 30,
    width: 300,
  },
  button: {
    width: "100%",
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  logo: {
    height: 330,
    justifyContent: "center",
    alignItems: "center",
  },
  topSection: {
    flex: 1,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F2F1EF",
  },
});
