import React from "react";

import {
  ScrollView,
  View,
  Image,
  Text,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";

import Typography from "constants/Typography";
import Colors from "constants/Colors";
import PrimaryButton from "../../components/PrimaryButton";
import CustomHeader, {
  Progress,
} from "screens/HelmRedesign/Onboarding/Components/HeaderComponent";

type Props = {
  onBackPress: () => void;
  onNextPress: () => void;
  loading?: boolean;
  titleText?: string;
  bodyText1: string;
  bodyText2?: string;
  headerImageSource: ImageSourcePropType;
  headerProgress?: Progress;
  buttonText?: string;
};

const ForkNext: React.FC<Props> = ({
  onBackPress,
  onNextPress,
  titleText,
  bodyText1,
  bodyText2,
  loading,
  headerImageSource,
  headerProgress,
  buttonText,
}) => {
  return (
    <View style={styles.container}>
      <CustomHeader onBackPress={onBackPress} headerProgress={headerProgress} />
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Image
          style={styles.headerImage}
          source={headerImageSource}
          resizeMode={"stretch"}
        />
        <View style={styles.title}>
          {titleText ? <Text style={styles.titleText}>{titleText}</Text> : null}
          <View style={styles.body}>
            <Text style={styles.bodyText}>{bodyText1}</Text>
          </View>
          <View style={styles.additionalContent}>
            <View style={styles.body}>
              <Text style={styles.bodyText}>{bodyText2}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.nextAction}>
        <PrimaryButton
          onPress={onNextPress}
          loading={loading}
          titleText={buttonText}
          disable={loading}
        />
      </View>
    </View>
  );
};

export default ForkNext;

const styles = StyleSheet.create({
  additionalContent: {
    paddingTop: 25,
    paddingBottom: 90,
  },
  nextAction: {
    bottom: "0%",
    alignItems: "center",
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  bodyText: {
    color: Colors.black,
    ...Typography.gilroysemi_28_line33,
    letterSpacing: -1,
  },
  body: {
    paddingTop: 4,
  },
  titleText: {
    color: Colors.DeepGreen,
    ...Typography.giloryExtraBold_18_line25,
    textTransform: "capitalize",
    height: 20,
    marginBottom: 10,
  },
  title: {
    paddingTop: 24,
  },
  headerImage: {
    height: 183,
    width: "100%",
    borderRadius: 12,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    backgroundColor: Colors.white,
  },
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});
