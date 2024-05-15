import { View, ScrollView, StyleSheet } from "react-native";
import CustomHeader from "../Components/HeaderComponent";
import StepCard from "../E-Waste/components/StepCard";
import PrimaryButton from "../../../../screens/HelmRedesign/components/PrimaryButton";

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
  headerstyle:any;
  headerText:string;
  onBackPress:()=>void;
  urlheading?:string;
  onButtonPress:()=>void;
  buttonText?:string;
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
  OHMImage,
  headerstyle,
  headerText,
  onBackPress,
  urlheading,
  onButtonPress,
  buttonText
}: OhmConnectStepsProps) => {
  return (
    <View style={{flex:1}}> 
     <CustomHeader headerStyle={headerstyle} HeadingText={headerText} onBackPress={onBackPress} />
     <ScrollView
          style={{ flexGrow: 1, paddingHorizontal: 18 }}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
           <StepCard
              cardTitle={title}
              headerTitle={step1NameText}
              MarkDownText={step1BodyText}
              OnLinkPress={onStep1ActionPress}
              url={urlheading}
            />
            <View style={styles.step2}>
            <StepCard
              cardTitle={step2NameText}
              headerTitle={step2TitleText}
              MarkDownText={step2BodyText}
            />
            </View>
        <View style={styles.step3}>
        <StepCard 
             cardTitle={step3TitleText}
              headerTitle={step3ActionText}
              MarkDownText={step3BodyText}
            />
        </View>
        <PrimaryButton
            titleText={buttonText}
            onPress={onButtonPress}
          />
    </ScrollView>
    </View>
  );
};

export default OhmConnectSteps;

const styles = StyleSheet.create({
  step3: {
    paddingTop: 40,
    paddingBottom:40,
  },
  step2: {
    paddingTop: 40,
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
