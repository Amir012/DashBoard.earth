import Typography from "constants/Typography";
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
import CustomHeader, { Progress } from "../Components/HeaderComponent";
import CloseIcon from "../../../../assets/svg/X.svg";
import PrimaryButton from "../../../../screens/HelmRedesign/components/PrimaryButton";
import SecondaryButton from "../../components/SecondaryButton";
interface Props {
  onBackPress?: () => void;
  titleText?: string;
  headerImageSource?: ImageSourcePropType;
  bodyText?: string;
  noButtonText?: string;
  yesButtonText?: string;
  notSureButtonText?: string;
  headerProgress?: Progress;
  PlantStyle?: any;
  ImageStyle?: any;
  onYesPress?: () => void;
  onNoButtonPress?: () => void;
  onNoSurePress?: () => void;
  PlantBasedOnboarding?: Boolean;
  bodystyle?: any;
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
  ImageStyle,
  PlantBasedOnboarding,
  bodystyle,
  onYesPress,
  onNoButtonPress,
  onNoSurePress,
}) => {
  const Button = () => (
    <View style={styles.buttonsContainer}>
      <View style={{ paddingBottom: 8 }}>
        {PlantBasedOnboarding ? (
          <SecondaryButton onPress={onYesPress} titleText={yesButtonText} />
        ) : (
          <PrimaryButton onPress={onYesPress} titleText={yesButtonText} />
        )}
      </View>
      <View style={{ paddingBottom: 8 }}>
        <PrimaryButton onPress={onNoButtonPress} titleText={noButtonText} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader
        onBackPress={onBackPress}
        headerProgress={headerProgress}
        CloseIcon={CloseIcon}
      />
      <ScrollView style={styles.content} bounces={false}>
        <View>
          <Image
            style={[ImageStyle ? styles.smallScreenImage : styles.headerImage]}
            source={headerImageSource}
            resizeMode={"stretch"}
          />
        </View>
        <View style={styles.title}>
          <Text style={styles.titleText}>{titleText}</Text>
          <View style={styles.body}>
            <Text style={[bodystyle, styles.bodyText]}>{bodyText}</Text>
          </View>
        </View>
      </ScrollView>
      <View style={{ paddingHorizontal: 16 }}>
        <Button />
        {notSureButtonText && (
          <PrimaryButton
            onPress={onNoSurePress}
            titleText={notSureButtonText}
          />
        )}
      </View>
    </View>
  );
};
export default Fork;
const styles = StyleSheet.create({
  smallScreenImage: {
    marginTop: 15,
    height: 161,
    width: "100%",
    borderRadius: 12,
    resizeMode: "contain",
  },
  buttonsContainer: {
    marginTop: 30,
  },
  bodyText: {
    color: Colors.black,
    ...Typography.gilroysemi_28_line33,
  },
  body: {
    paddingTop: 10,
  },
  titleText: {
    color: Colors.DeepGreen,
    ...Typography.giloryExtraBold_18_line25,
    textTransform: "capitalize",
  },
  title: {
    marginTop: 24,
  },
  headerImage: {
    height: 183,
    width: "100%",
    borderRadius: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: Colors.white,
  },
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});
