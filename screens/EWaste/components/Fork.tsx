import Colors from "constants/Colors";
import React from "react";
import { ScrollView, View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";
import CustomHeader from "screens/Beta/Component/HeaderComponent";

interface Props {
  onBackPress: () => void;
  titleText: string;
  bodyText: string;
  noButtonText: string;
  yesButtonText: string;
  notSureButtonText: string;
  onYesPress: () => void;
  onNoButtonPress: () => void;
  onNoSurePress: () => void;
}

const Fork: React.FC<Props> = ({
  onBackPress,
  titleText,
  bodyText,
  noButtonText,
  yesButtonText,
  notSureButtonText,
  onYesPress,
  onNoButtonPress,
  onNoSurePress,
}) => {
  return (
    <View
      style={styles.container}
    >
      <CustomHeader
        onBackPress={onBackPress}
      />
      <ScrollView
        style={styles.content}
        bounces={false}
      >
        <View>
          <Image
            style={styles.headerImage}
            source={require("../../../assets/images/EWaste-fork.png")}
            resizeMode={"stretch"}
          />
        </View>
        <View style={styles.title}>
          <Text
            style={styles.titleText}
          >
            {titleText}
          </Text>
          <View style={styles.body}>
            <Text
              style={styles.bodyText}
            >
              {bodyText}
            </Text>
          </View>
        </View>
        <View
          style={styles.buttonsContainer}
        >
          <TouchableOpacity
            onPress={onNoButtonPress}
            style={styles.leftButton}
          >
            <Text
              style={styles.buttonText}
            >
              {noButtonText}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onYesPress}
            style={styles.rightButton}
          >
            <Text
              style={styles.buttonText}
            >
              {yesButtonText}
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={onNoSurePress}
          style={styles.fullButton}
        >
          <Text
            style={styles.buttonText}
          >
            {notSureButtonText}
          </Text>
        </TouchableOpacity>
      </ScrollView>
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
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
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
    marginTop: 10,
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
})