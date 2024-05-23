import ChoiceButton from "components/ChoiceButton";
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
  titleText: string;
  headerImageSource: ImageSourcePropType;
  bodyText: string;
  noButtonText: string;
  yesButtonText: string;
  notSureButtonText?: string;
  headerProgress?: Progress;
  PlantStyle:any;
  ImageStyle?:any;
  onYesPress: () => void;
  onNoButtonPress?: () => void;
  onNoSurePress?: () => void;
}

const Fork: React.FC<Props> = ({
  onBackPress,
  titleText,
  headerImageSource,
  bodyText,
  noButtonText,
  yesButtonText,
  notSureButtonText,
  headerProgress,
  PlantStyle,
  ImageStyle,
  onYesPress,
  onNoButtonPress,
  onNoSurePress,
}) => {
  const Button = () => (
    <View style={styles.buttonsContainer}>
      <View style={{ width: "100%", flexDirection: "row" }}>
        <View style={{ flex: 1, paddingRight: 4 }}>
          <ChoiceButton onPress={onNoButtonPress} titleText={noButtonText} />
        </View>
        <View style={{ flex: 1, paddingLeft: 4 }}>
          <ChoiceButton onPress={onYesPress} titleText={yesButtonText} />
        </View>
      </View>
    </View>
  );
  return (
    <View style={styles.container}>
      <CustomHeader onBackPress={onBackPress} headerProgress={headerProgress} />
      <ScrollView style={styles.content} bounces={false}>
        <View>
          <Image
            style={[ImageStyle ? styles.smallScreenImage:styles.headerImage ,{marginTop:PlantStyle?19:0}]}
            source={headerImageSource}
            resizeMode={"stretch"}
          />
        </View>
        <View style={styles.title}>
          <Text style={styles.titleText}>{titleText}</Text>
          <View style={styles.body}>
            <Text style={styles.bodyText}>{bodyText}</Text>
          </View>
        </View>
        {notSureButtonText && (
          <View>
            <Button />
            <View style={{ width: "100%", flexDirection: "row" }}>
              <ChoiceButton
                onPress={onNoSurePress}
                titleText={notSureButtonText}
              />
            </View>
          </View>
        )}
      </ScrollView>
     {!notSureButtonText &&
      <View style={{paddingHorizontal:20}}>
      <Button />
      </View>
      }
    </View>
  );
};

export default Fork;

const styles = StyleSheet.create({
  rightButton: {
    height: 56,
    width: "48%",
    backgroundColor: "#2538371A",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
  },
  smallScreenImage:{
    marginTop:15,
    height: 161,
    width: "100%",
    borderRadius: 12,
    resizeMode:'contain',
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
    marginTop: 40,
  },
  headerImage: {
    height: 183,
    width: "100%",
    borderRadius: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
  },
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});
