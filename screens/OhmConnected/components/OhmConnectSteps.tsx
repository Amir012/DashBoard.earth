import { View, Text, ScrollView, StyleSheet } from "react-native";
import OhmActionSection from "./OhmActionSection";

interface OhmConnectStepsProps {
  title: string;
  step1NameText: string;
  step1TitleText: string;
  step1BodyText: string;
  step1ActionText: string;
  onStep1ActionPress: () => void;
  step2NameText: string;
  step2TitleText: string;
  step2BodyText: string;
  onStep2ActionPress: () => void;
  step3NameText: string;
  step3TitleText: string;
  step3ActionText: string;
  onStep3ActionPress: () => void;
}

const OhmConnectSteps = ({
  title,
  step1NameText,
  step1TitleText,
  step1BodyText,
  step1ActionText,
  onStep1ActionPress,
  step2NameText,
  step2TitleText,
  step2BodyText,
  onStep2ActionPress,
  step3NameText,
  step3TitleText,
  step3ActionText,
  onStep3ActionPress,
}: OhmConnectStepsProps) => {
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
        </View>
        <OhmActionSection
          stepNameText={step1NameText}
          titleText={step1TitleText}
          bodyText={step1BodyText}
          actionText={step1ActionText}
          onActionPress={onStep1ActionPress}
        />
        <View style={styles.step2}>
          <OhmActionSection
            stepNameText={step2NameText}
            titleText={step2TitleText}
            bodyText={step2BodyText}
            onActionPress={onStep2ActionPress}
            image={require("../../../assets/images/ohmPhone.png")}
          />
        </View>
        <View style={styles.step3}>
          <OhmActionSection
            stepNameText={step3NameText}
            titleText={step3TitleText}
            actionText={step3ActionText}
            onActionPress={onStep3ActionPress}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default OhmConnectSteps;

const styles = StyleSheet.create({
  step3: {
    paddingTop: 7,
  },
  step2: {
    paddingTop: 7,
  },
  title: {
    color: "#253837",
    fontFamily: "gilroy-bold",
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 33,
  },
  titleContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 15,
  },
});
