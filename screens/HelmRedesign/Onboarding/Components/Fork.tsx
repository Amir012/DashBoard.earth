import React from "react";

import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import CloseIcon from "assets/svg/X.svg";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import PrimaryButton from "screens/HelmRedesign/components/PrimaryButton";
import SecondaryButton from "../../components/SecondaryButton";
import CustomHeader, { Progress } from "../Components/HeaderComponent";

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
  secondaryYesButton?: boolean;
  onNoButtonPress?: () => void;
  secondaryNoButton?: boolean;
  onNoSurePress?: () => void;
  bodystyle?: any;
}

function Buttons({
  secondaryYesButton,
  onYesPress,
  yesButtonText,
  secondaryNoButton,
  onNoButtonPress,
  noButtonText,
}: {
  secondaryYesButton?: boolean;
  onYesPress?: () => void;
  yesButtonText?: string;
  secondaryNoButton?: boolean;
  onNoButtonPress?: () => void;
  noButtonText?: string;
}) {
  return (
    <View style={styles.buttonsContainer}>
      <View style={{ paddingBottom: 8 }}>
        {secondaryYesButton ? (
          <SecondaryButton onPress={onYesPress} titleText={yesButtonText} />
        ) : (
          <PrimaryButton onPress={onYesPress} titleText={yesButtonText} />
        )}
      </View>
      <View style={{ paddingBottom: 8 }}>
        {secondaryNoButton ? (
          <SecondaryButton onPress={onNoButtonPress} titleText={noButtonText} />
        ) : (
          <PrimaryButton onPress={onNoButtonPress} titleText={noButtonText} />
        )}
      </View>
    </View>
  );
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
  secondaryYesButton,
  secondaryNoButton,
  bodystyle,
  onYesPress,
  onNoButtonPress,
  onNoSurePress,
}) => {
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
        <Buttons
          secondaryYesButton={secondaryYesButton}
          secondaryNoButton={secondaryNoButton}
          noButtonText={noButtonText}
          yesButtonText={yesButtonText}
          onYesPress={onYesPress}
          onNoButtonPress={onNoButtonPress}
        />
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
