import { View, Text, StyleSheet} from "react-native";
import CabbyShadow from "../../../../assets/svg/CabbyShadow.svg";
import StarBadge from "./StarBadge";
import ActivityStarBadge from "../../../../assets/svg/ActivityStarBadge.svg";
import PrimaryButton from "../../components/PrimaryButton";

interface Props {
  titleText: string;
  badgeValue: string;
  descriptionText: string;
  onContinue: () => void;
  continueButtonText: string;
}

const Welcome = ({
  titleText,
  badgeValue,
  descriptionText,
  onContinue,
  continueButtonText,
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <CabbyShadow />
      </View>
      <View style={styles.content}>
        <View style={styles.title}>
          <Text style={styles.titleText}>{titleText}</Text>
        </View>
        <View style={styles.badge}>
          <StarBadge text={badgeValue} icon={<ActivityStarBadge />} />
        </View>
        <View>
          <Text style={styles.descriptionText}>{descriptionText}</Text>
        </View>
      </View>
      <View style={styles.button}>
        <PrimaryButton onPress={onContinue} titleText={continueButtonText} />
      </View>
    </View>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  button: {
    width: "100%",
  },
  descriptionText: {
    fontSize: 15,
    fontFamily: "gilroy-semibold",
    fontWeight: "600",
    lineHeight: 18,
  },
  badge: {
    paddingBottom: 20,
  },
  titleText: {
    fontSize: 48,
    fontFamily: "gilroy-extrabold",
    fontWeight: "800",
    lineHeight: 48,
  },
  title: {
    paddingVertical: 30,
  },
  content: {
    flex: 1,
  },
  logo: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
})