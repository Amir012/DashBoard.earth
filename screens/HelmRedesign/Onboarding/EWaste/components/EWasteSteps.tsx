import React from "react";
import { View,StyleSheet,ScrollView } from "react-native";
import StepCard from "./StepCard";
import Colors from "constants/Colors";
import CustomHeader from "../../Components/HeaderComponent";
import PrimaryButton  from "../../../components/PrimaryButton";
import Typography from "constants/Typography";
interface Props {
  onBackPress: any;
  headerText: string;
  step1Title: string;
  step1HeaderTitle: string;
  step1Body: string;
  step2Title: string;
  step2HeaderTitle: string;
  step3Title: string;
  step3HeaderTitle: string;
  buttonText?: string;
  ButtonOnpress?: any;
  headerstyle?: any;
  mapHeading?:string;
  OnMapPress?: () => void;
  OnLinkPress?: (url: string) => void;
  urlheading?:any;
}

const EWasteSteps = ({
  headerstyle,
  onBackPress,
  headerText,
  step1Title,
  urlheading,
  step1HeaderTitle,
  step1Body,
  step2Title,
  step2HeaderTitle,
  step3Title,
  step3HeaderTitle,
  buttonText,
  ButtonOnpress,
  OnMapPress,
  OnLinkPress,
  mapHeading,
}: Props) => {
  return (
    <View style={styles.container}>
      <>
        <CustomHeader headerStyle={headerstyle} HeadingStyle={styles.HeadingStyle} HeadingText={headerText} onBackPress={onBackPress} />
        <ScrollView
          style={{ flexGrow: 1, paddingHorizontal: 18 }}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.step1}>
            <StepCard
              cardTitle={step1Title}
              headerTitle={step1HeaderTitle}
              MarkDownText={step1Body}
              OnLinkPress={OnLinkPress}
              url={urlheading}
            />
           <View style={{paddingTop:10}}>
           <StepCard
             cardTitle={step2Title}
              headerTitle={mapHeading}
              OnMapPress={OnMapPress}
              map={true}
            />
            </View>
          </View>
          <View style={styles.step2}>
            <StepCard cardTitle={step2Title} headerTitle={step2HeaderTitle} />
          </View>
          <View style={styles.step3}>
            <StepCard cardTitle={step3Title} headerTitle={step3HeaderTitle} />
          </View>
        </ScrollView>
        <View style={{ paddingHorizontal: 18, bottom: 0 }}>
        <PrimaryButton
            titleText={buttonText}
            onPress={ButtonOnpress}
          />
      </View>
      </>
  </View>  
  );
};

const styles = StyleSheet.create({
  step3: {
    marginBottom:30,
  },
  step2: {
    paddingTop: 14,
  },
  step1: {
    paddingTop: 12,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.fff_white,
  },
  HeadingStyle:{
    alignSelf:'center',
    paddingLeft:16,
    color:Colors.black,
    ...Typography.giloryExtraBold_16_line16,
    letterSpacing:-0.16,
  }
});

export default EWasteSteps;
