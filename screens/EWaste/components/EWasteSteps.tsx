import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import StepCard from "./StepCard";
import Typography from '../../../constants/Typography'
import Colors from "../../../constants/Colors";
import Button from "../../../components/Button";
import CustomHeader from "../../../screens/Compost/Component/HeaderComponent";
import LoadingButton from "../../../components/LoadinButton";
import { ActivityIndicator } from "react-native-paper";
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
  loading?:boolean;
  mapHeading?:string;
  OnMapPress?: () => void;
  OnLinkPress?: (url: string) => void;
  EWasteLoading?:boolean,
  urlheading?:any;
}

const EWasteSteps = ({
  headerstyle,
  onBackPress,
  headerText,
  step1Title,
  loading,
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
  EWasteLoading,
  mapHeading
}: Props) => {
  return (
    <View style={styles.container}>
    {EWasteLoading ? (
      <ActivityIndicator
        color={Colors.boldGreenGround}
        size="small"
        style={{ flex: 1 }}
      />
    ) : (
      <>
        <CustomHeader headerStyle={headerstyle} onBackPress={onBackPress} />
        <ScrollView
          style={{ flexGrow: 1, marginBottom: 100 }}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.headerText} numberOfLines={2}>
              {headerText}
            </Text>
          </View>
          <View style={styles.step1}>
            <StepCard
              cardTitle={step1Title}
              headerTitle={step1HeaderTitle}
              MarkDownText={step1Body}
              OnLinkPress={OnLinkPress}
              url={urlheading}
            />
             <StepCard
              mapHeading={mapHeading}
              OnMapPress={OnMapPress}
              map={true}
            />
          </View>
          <View style={styles.step2}>
            <StepCard cardTitle={step2Title} headerTitle={step2HeaderTitle} />
          </View>
          <View style={styles.step3}>
            <StepCard cardTitle={step3Title} headerTitle={step3HeaderTitle} />
          </View>
        </ScrollView>
        {loading ? (
          <LoadingButton containerStyle={styles.Compost_button} />
        ) : (
          <Button
            style={[styles.Compost_button]}
            type="primary"
            labelStyle={styles.buttonTextCompost}
            label={buttonText}
            onPress={ButtonOnpress}
            button_compost={true}
          />
        )}
      </>
    )}
  </View>  
  );
};

const styles = StyleSheet.create({
  step3: {
    paddingTop: 14,
    marginBottom:30,
  },
  step2: {
    paddingTop: 14,
  },
  step1: {
    paddingTop: 24,
  },
  headerText: {
    paddingHorizontal:"8%",
    textAlign:'center',
    fontFamily: "gilroy-bold",
    fontSize: 28,
    fontWeight: "700",
  },
  header: {
    paddingTop: 29,
    alignItems: "center",
  },
  backButton: {
    backgroundColor: "transparent",
  },
  container: {
    flex: 1,
    paddingHorizontal: 21,
    backgroundColor: Colors.fff_white,
  },
  Compost_button: {
    position: "absolute",
    bottom: "1%",
    alignSelf: "center",
    marginTop: 34,
    marginHorizontal: 22,
    backgroundColor: Colors.primaryGround900,
    height: 56,
    width: "100%",
    marginBottom: 30,
  },
  buttonTextCompost: {
    ...Typography.Actiontitles,
    color: Colors.white,
  },
});

export default EWasteSteps;
