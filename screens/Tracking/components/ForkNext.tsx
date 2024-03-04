import NextButton from "components/NextButton";
import Colors from "constants/Colors";
import React from "react";
import {
  ScrollView,
  View,
  Image,
  Text,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";
import CustomHeader, { Progress } from "screens/Tracking/components/HeaderComponent";

interface Props {
  onBackPress: () => void;
  onNextPress: () => void;
  loading?: any;
  titleText?: string;
  bodyText1: string;
  bodyText2?: string;
  headerImageSource: ImageSourcePropType;
  headerProgress?: Progress;
}

const ForkNext: React.FC<Props> = ({
  onBackPress,
  onNextPress,
  titleText,
  bodyText1,
  bodyText2,
  loading,
  headerImageSource,
  headerProgress,
}) => {
  return (
    <View style={styles.container}>
      <CustomHeader onBackPress={onBackPress} headerProgress={headerProgress} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View>
          <Image
            style={styles.headerImage}
            source={headerImageSource}
            resizeMode={"stretch"}
          />
        </View>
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
      <View
          style={styles.nextAction}
        >
          <NextButton loading={loading} onPress={onNextPress} />
        </View>
    </View>
  );
};

export default ForkNext;

const styles = StyleSheet.create({
  additionalContent: {
    paddingTop: 30,
    paddingBottom:100,
  },
  nextAction: {
    position: "absolute",
    bottom: "2.5%",
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
    end: "6%",
    zIndex: 1,
  },
  rightButton: {
    height: 56,
    width: "48%",
    backgroundColor: "#2538371A",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
  },
  fullButton: {
    height: 56,
    width: "100%",
    backgroundColor: "#2538371A",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    marginBottom: 50,
  },
  buttonText: {
    color: Colors.primaryGround900,
    fontSize: 18,
    fontFamily: "gilroy-bold",
    lineHeight: 18,
  },
  leftButton: {
    height: 56,
    width: "48%",
    backgroundColor: "#2538371A",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
  },
  buttonsContainer: {
    marginTop: 30,
    marginBottom: 20,
    height: 56,
  },
  bodyText: {
    color: "#253837",
    fontSize: 28,
    fontWeight: "600",
    lineHeight: 33.6,
    fontFamily: "gilroy-semibold",
  },
  body: {
    paddingTop: 4,
  },
  titleText: {
    color: "#253837",
    fontSize: 18,
    fontWeight: "500",
    lineHeight: 25.2,
    fontFamily: "gilroy-medium",
  },
  title: {
    paddingTop: 30,
  },
  headerImage: {
    height: 183,
    width: "100%",
    borderRadius: 12,
  },
  content: {
    flexGrow: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
  },
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});
