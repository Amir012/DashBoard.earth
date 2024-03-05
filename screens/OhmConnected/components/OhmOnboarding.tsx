import { View, Image, Text } from "react-native";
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
    <View style={{ flex: 1 }}>
      <CustomHeader onBackPress={onBackPress} />
      <View style={{ flex: 1, paddingHorizontal: 15, paddingTop: 10 }}>
        <View>
          <Image
            source={imageSource}
            style={{ width: "100%", height: null, aspectRatio: 1.9 }}
          />
        </View>
        <View style={{ paddingTop: 35 }}>
          <Text
            style={{
              color: "#253837",
              fontSize: 15,
              fontFamily: "gilroy-medium",
              fontWeight: "500",
              lineHeight: 22,
            }}
          >
            {titleText}
          </Text>
          <Text
            style={{
              color: "#253837",
              fontFamily: "gilroy-semibold",
              fontSize: 24,
              lineHeight: 28,
              fontWeight: "600",
            }}
          >
            {bodyText}
          </Text>
        </View>
      </View>
      <View style={{ paddingHorizontal: 15, width: '100%', height: 56 }}>
        <PrimaryButton titleText={continueText} onPress={onNextPress} />
      </View>
    </View>
  );
};

export default OhmOnboarding1;
