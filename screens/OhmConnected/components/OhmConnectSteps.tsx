import { View, Text, ScrollView, StyleSheet } from "react-native";
import OhmActionSection from "./OhmActionSection";
import { ActivityIndicator } from "react-native-paper";
import Colors from "../../../constants/Colors";

interface OhmConnectStepsProps {
  title: string;
  step1NameText: string;
  step1TitleText: string;
  step1BodyText: string;
  step1ActionText: string;
  onStep1ActionPress: () => void;
  loading?:boolean;
  step2NameText: string;
  step2TitleText: string;
  step2BodyText: string;
  step3TitleText: string;
  step3BodyText: string;
  step3ActionText: string;
  onStep3ActionPress: () => void;
  OHMImage:any;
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
  step3TitleText,
  step3BodyText,
  step3ActionText,
  onStep3ActionPress,
  loading,
  OHMImage
}: OhmConnectStepsProps) => {
  return (
    <View style={{flex:1}}> 
    {
      loading  ? (
      <ActivityIndicator
        color={Colors.boldGreenGround}
        size="small"
        style={{ flex: 1 }}
      />
    ) : (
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
            ImageTextStyle={true}
            stepNameText={step2NameText}
            titleText={step2TitleText}
            bodyText={step2BodyText}
            ImageSource={OHMImage}
          />
        </View>
        <View style={styles.step3}>
          <OhmActionSection
            stepNameText={step3TitleText}
            titleText={step3BodyText}
            actionText={step3ActionText}
            onActionPress={onStep3ActionPress}
          />
        </View>
      </View>
    </ScrollView>
    )}
    </View>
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
    textAlign:'center',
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
