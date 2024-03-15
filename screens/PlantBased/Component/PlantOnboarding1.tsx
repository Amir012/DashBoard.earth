import { View, Image, Text, StyleSheet } from "react-native";
import CustomHeader from "../../Tracking/components/HeaderComponent";
import PrimaryButton from "components/PrimaryButton";
import Typography from "../../../constants/Typography";
interface PlantOnBoarding1Props {
  imageSource: any;
  onBackPress: () => void;
  bodyText: string;
  continueText: string;
  onNextPress: () => void;
}

const PlantOnBoarding1 = ({
  imageSource,
  onBackPress,
  bodyText,
  continueText,
  onNextPress,
}: PlantOnBoarding1Props) => {
  return (
    <View style={styles.container}>
      <CustomHeader onBackPress={onBackPress} />
      <View style={styles.imageContainer}>
        <View>
          <Image
            source={imageSource}
            style={styles.image}
            onError={(error) => console.error("Image loading error:", error)}
          />
        </View>
        <View style={styles.bodyContainer}>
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

export default PlantOnBoarding1;

const styles = StyleSheet.create({
  actionContainer: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    width: '100%',
    height: 75,
  },
  body: {
    color: "#253837",
    ...Typography.gilroysemi_28_line33,
    paddingTop: 10,
    paddingRight:10,
  },
  title: {
    color: "#253837",
    ...Typography.gilroysemi_28_line33,
  },
  bodyContainer: {
    paddingTop: 35,
  },
  image: {
    width: "100%",
    borderRadius:12,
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