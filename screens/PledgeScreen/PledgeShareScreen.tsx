import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
  Platform,
} from "react-native";
import * as Sharing from "expo-sharing";
import * as ImageManipulator from "expo-image-manipulator";
import { styles } from "./styles";
import BackBold from "assets/svg/BackBold.svg";
import Colors from "constants/Colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Button from "components/Button";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";

const PledgeShareScreen = ({ route, navigation }) => {
  const { stepData, url, data, imageURlIS } = route?.params;
  const language = useRecoilValue(LanguageData);
  const title = LanguageTranslation("PLEDGE_SOCIAL_SHARE_TEXT", language);

  const handleBack = () => {
    navigation.goBack();
  };
  const handlePledgeComplete = () => {
    navigation.pop();
    navigation.pop();
  };

  const handlePledgeScreen = async () => {
    // let urlIS = url;
    // const imageTmp = await ImageManipulator.manipulateAsync(`${imageURlIS}`);
    // Sharing.shareAsync(imageTmp?.uri,{
    //   dialogTitle: 'MyWater data',
    // });

    await Share.share(
      {
        title: `${title}`,
        message: `${title}\n${url}`,
        // url: imageURlIS,
      },
      {
        dialogTitle: "Share TagWag App",
        excludedActivityTypes: [],
      }
    );
  };
  return (
    <View style={styles.pledgeSuccessMain}>
      <ScrollView
        style={styles.pledgeSuccessScroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text style={styles.pledgeTitle}>{LanguageTranslation('PLEDGE_CONFIRMATION_HEADER', language)}</Text>
        <Image
          resizeMode="contain"
          style={styles.pledgeSuccessImg}
          source={require("../../assets/images/raiseHand.png")}
        />
        <Text style={styles.thankyouTextOne}>
          {stepData?.localeStrings?.richCompletionConfirmation}
        </Text>
      </ScrollView>
      <Button
        onPress={handlePledgeScreen}
        label={LanguageTranslation('PLEDGE_SHARE_BUTTON', language)}
        style={styles.pledgeBtn}
      />
      <TouchableOpacity
        onPress={handlePledgeComplete}
        style={styles.pledgeSkipBtn}
      >
        <Text style={styles.pledgeSkipBtnText}>
          {LanguageTranslation('SKIP_SHARE_BUTTON', language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default PledgeShareScreen;
