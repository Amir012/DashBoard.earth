import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import StepCard from "./StepCard";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Button from "components/Button";
import CustomHeader from "screens/Beta/Component/HeaderComponent";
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
  ButtonOnpress?:any;
  headerstyle?:any;
}

const EWasteSteps = ({
  headerstyle,
  onBackPress,
  headerText,
  step1Title,
  step1HeaderTitle,
  step1Body,
  step2Title,
  step2HeaderTitle,
  step3Title,
  step3HeaderTitle,
  buttonText,
  ButtonOnpress
}: Props) => {
  return (
    <View style={styles.container}>
          <CustomHeader
           headerStyle={headerstyle}
        onBackPress={onBackPress}
      />
      <View style={styles.header}>
        <Text style={styles.headerText}>{headerText}</Text>
      </View>
      <View style={styles.step1}>
        <StepCard
          cardTitle={step1Title}
          headerTitle={step1HeaderTitle}
          body={step1Body}
        />
      </View>
      <View style={styles.step2}>
        <StepCard cardTitle={step2Title} headerTitle={step2HeaderTitle} />
      </View>
      <View style={styles.step3}>
        <StepCard cardTitle={step3Title} headerTitle={step3HeaderTitle} />
      </View>
      <Button
        style={[styles.Compost_button]}
        type="primary"
        labelStyle={styles.buttonTextCompost}
        label={buttonText}
        onPress={ButtonOnpress}
        button_compost={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  step3: {
    paddingTop: 14,
  },
  step2: {
    paddingTop: 14,
  },
  step1: {
    paddingTop: 30,
  },
  headerText: {
    fontFamily: "gilroy-bold",
    fontSize: 28,
    fontWeight: "700",
  },
  header: {
    paddingTop: 31,
    alignItems: "center",
  },
  backButton: {
    backgroundColor: "transparent",
  },
  container: {
    flex: 1,
    paddingHorizontal: 21,
  },
  Compost_button: {
    marginTop: 34,
    backgroundColor: Colors.primaryGround900,
    height: 56,
    marginBottom: 30,
  },
  buttonTextCompost: {
    ...Typography.Actiontitles,
    color: Colors.white,
  },
});

export default EWasteSteps;
