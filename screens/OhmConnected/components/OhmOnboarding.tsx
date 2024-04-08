import { View, Image, Text, StyleSheet } from "react-native";
import CustomHeader from "../../Tracking/components/HeaderComponent";
import PrimaryButton from "components/PrimaryButton";
import Typography from "../../../constants/Typography";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
interface OhmOnboarding1Props {
  imageSource: any;
  onBackPress: () => void;
  titleText: string;
  bodyText: string;
  continueText: string;
  onNextPress: () => void;
  Loading?:boolean;
}

const OhmOnboarding1 = ({
  imageSource,
  onBackPress,
  titleText,
  bodyText,
  continueText,
  onNextPress,
  Loading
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
      {Loading ? (
          <ActivityIndicator
            color={Colors.primaryGround900}
            size="small"
            style={{ flex: 1 }}
          />
        ) : ( <PrimaryButton titleText={continueText} onPress={onNextPress} />)}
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
    ...Typography.gilroysemi_28_line33,
    paddingTop: 10,
    paddingRight:10,
  },
  title: {
    color: "#253837",
    fontSize: 15,
    fontFamily: "gilroy-medium",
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