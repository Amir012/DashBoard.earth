import { View, Image, Text, StyleSheet } from "react-native";
import CustomHeader from "../../Tracking/components/HeaderComponent";
import PrimaryButton from "components/PrimaryButton";

interface OhmOnboarding1Props {
  imageSource: any;
  onBackPress: () => void;
  titleText: string;
  bodyText: string;
  continueText: string;
  onNextPress: () => void;
}

const OhmOnboarding1 = ({
  imageSource,
  onBackPress,
  titleText,
  bodyText,
  continueText,
  onNextPress,
}: OhmOnboarding1Props) => {
  return (
    <View style={styles.container}>
      <CustomHeader onBackPress={onBackPress} />
      <View style={styles.imageContainer}>
        <View>
          <Image
            source={imageSource}
            style={styles.image}
          />
        </View>
        <View style={styles.bodyContainer}>
          <Text
            style={styles.title}
          >
            {titleText}
          </Text>
          <Text
            style={styles.body}
          >
            {bodyText}
          </Text>
        </View>
      </View>
      <View style={styles.actionContainer}>
        <PrimaryButton titleText={continueText} onPress={onNextPress} />
      </View>
    </View>
  );
};

export default OhmOnboarding1;

const styles = StyleSheet.create({
  actionContainer: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    width: '100%',
    height: 75,
  },
  body: {
    color: "#253837",
    fontFamily: "gilroy-semibold",
    fontSize: 24,
    lineHeight: 28,
    fontWeight: "600",
    paddingTop: 10,
  },
  title: {
    color: "#253837",
    fontSize: 15,
    fontFamily: "gilroy-medium",
    fontWeight: "500",
    lineHeight: 22,
  },
  bodyContainer: {
    paddingTop: 35,
  },
  image: {
    width: "100%",
    height: null,
    aspectRatio: 1.9,
  },
  imageContainer: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  container: {
    flex: 1,
  },
})