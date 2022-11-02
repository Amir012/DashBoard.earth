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
        <View style={styles.headerView}>
          <TouchableOpacity onPress={handleBack}>
            <BackBold width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
          <View style={styles.headerRowView}>
            <TouchableOpacity
              style={{ marginLeft: 13 }}
              onPress={handlePledgeScreen}
            >
              <MaterialCommunityIcons
                name="share-circle"
                size={24}
                color={Colors.techNotes}
              />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.pledgeTitle}>{"Share your pledge"}</Text>
        <Image
          resizeMode="contain"
          style={styles.pledgeSuccessImg}
          source={require("../../assets/images/raiseHand.png")}
        />
        <Text style={styles.thankyouTextOne}>
          {
            "Share your pledge with friends to spread the word. Bonus points for tagging and nominating businesses on social media to ask them to do their part! Let’s send a signal that we want a livable future and hold everyone accountable to create it - together.  Let’s show up for our city during this unprecedented drought."
          }
        </Text>
      </ScrollView>
      <Button
        onPress={handlePledgeScreen}
        label={LanguageTranslation("PLEDGE_SHARE_BUTTON", language)}
        style={styles.pledgeBtn}
      />
      <TouchableOpacity
        onPress={handlePledgeComplete}
        style={styles.pledgeSkipBtn}
      >
        <Text style={styles.pledgeSkipBtnText}>
          {" "}
          {LanguageTranslation("SKIP_SHARE_BUTTON", language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default PledgeShareScreen;
