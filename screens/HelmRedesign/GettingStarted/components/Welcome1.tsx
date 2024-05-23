import { View, StyleSheet } from "react-native";
import PrimaryButton from "../../../../screens/HelmRedesign/components/PrimaryButton";
import GlobeLogo from "../../components/GlobeLogo";
import ProgressDotSlider from "./ProgressDotSlider";
import CheckItem from "./CheckItem";

interface Props {
  firstDescriptionText: string;
  secondDescriptionText: string;
  thridDescriptionText: string;
  continueButtonText: string;
  onContinue: () => void;
}

const Welcome1 = ({
  firstDescriptionText,
  secondDescriptionText,
  thridDescriptionText,
  continueButtonText,
  onContinue
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.logo}>
          <GlobeLogo />
        </View>
        <View style={styles.content}>
          <CheckItem text={firstDescriptionText} />
          <CheckItem text={secondDescriptionText} />
          <CheckItem text={thridDescriptionText} />
        </View>
      </View>
      <ProgressDotSlider numItems={2} selectedItem={0} />
      <View style={styles.button}>
        <PrimaryButton onPress={onContinue} titleText={continueButtonText} />
      </View>
    </View>
  );
};

export default Welcome1;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  content: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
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
