import { View, Image, Text, StyleSheet, ScrollView } from "react-native";
import CustomHeader from "../../Tracking/components/HeaderComponent";
import PrimaryButton from "components/PrimaryButton";
import Typography from "../../../constants/Typography";
import useScreenHeight from "components/UserscreenHeight";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
interface PlantOnBoarding1Props {
  imageSource: any;
  onBackPress: () => void;
  bodyText: string;
  continueText: string;
  onNextPress: () => void;
  Loading: any;
}

const PlantOnBoarding1 = ({
  imageSource,
  onBackPress,
  bodyText,
  continueText,
  onNextPress,
  Loading,
}: PlantOnBoarding1Props) => {
  const isScreenHeightLessThan700 = useScreenHeight();
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <CustomHeader onBackPress={onBackPress} />
        <View style={styles.imageContainer}>
          <View>
            <Image
              source={imageSource}
              style={
                isScreenHeightLessThan700
                  ? styles.smallDeviceImage
                  : styles.image
              }
              onError={(error) => console.error("Image loading error:", error)}
            />
          </View>
          <View style={styles.bodyContainer}>
            <Text
              style={
                isScreenHeightLessThan700
                  ? styles.bodyForSmallDevice
                  : styles.body
              }
            >
              {bodyText}
            </Text>
          </View>
        </View>
      </ScrollView>
      <View style={styles.actionContainer}>
        {Loading ? (
          <ActivityIndicator
            color={Colors.primaryGround900}
            size="small"
            style={{ flex: 1 }}
          />
        ) : (
          <PrimaryButton titleText={continueText} onPress={onNextPress} />
        )}
      </View>
    </View>
  );
};

export default PlantOnBoarding1;

const styles = StyleSheet.create({
  actionContainer: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    width: "100%",
    height: 75,
  },
  body: {
    color: "#253837",
    ...Typography.gilroysemi_28_line33,
    paddingTop: 10,
    paddingRight: 10,
    marginBottom: 20,
  },
  bodyForSmallDevice: {
    color: "#253837",
    ...Typography.gilroy_semibold_22_line26,
    paddingTop: 10,
    paddingRight: 18,
    marginBottom: 20,
  },
  title: {
    color: "#253837",
    ...Typography.gilroysemi_28_line33,
  },
  bodyContainer: {
    paddingTop: 35,
  },
  smallDeviceImage: {
    width: "100%",
    borderRadius: 12,
    height: 161,
    // aspectRatio: 1.9,
  },
  image: {
    width: "100%",
    borderRadius: 12,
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
});
