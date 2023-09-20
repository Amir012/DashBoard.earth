import React, {  } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import Checkbox from "../../../assets/svg/Checkbox.svg";
import PottedPlant from "../../../assets/svg/PottedPlant_outline.svg";
import Confetti from "../../../assets/svg/Confetti.svg";
import CompostHeader from "components/CompostHeader";
import { InAppBrowser } from "react-native-inappbrowser-reborn";

interface Props {
  navigation: any;
  route: any;
}
const Reward: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);

  const handleLearnMorePress = async () => {
    const url = "https://www.dashboard.earth/prize-guidelines";

    if (await InAppBrowser.isAvailable()) {
      await InAppBrowser.open(url);
    } else {
      Linking.openURL(url);
    }
  };

  return (
    <View style={styles.containerScreen}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <CompostHeader image={require("../../../assets/images/Profile.png")} />
        <View style={styles.containerContent}>
          <View style={styles.imagePlaceholder}>
            <Text>placeholder for image</Text>
          </View>
          <View style={styles.title}>
            <Text style={styles.textTitle}>
              {LanguageTranslation("REWARDS_HEADER", language)}
            </Text>
          </View>
          <View
            style={styles.prize}
          >
            <Text
              style={styles.textPrizeDescription}
            >
              {LanguageTranslation("REWARDS_PRIZE_DESCRIPTION", language)}
            </Text>
          </View>
          <View style={styles.containerBody}>
            <View
              style={styles.rowHeaderDescription}
            >
              <Text
                style={styles.textSubheader}
              >
                {LanguageTranslation("REWARDS_SUBHEADER", language)}
              </Text>
              <TouchableOpacity onPress={handleLearnMorePress}>
                <Text
                  style={styles.link}
                >
                  {LanguageTranslation("REWARDS_LEARN_MORE", language)}
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={styles.rowDescription}
            >
              <View
                style={styles.iconDescription}
              >
                <Checkbox />
              </View>
              <Text
                numberOfLines={2}
                style={styles.textDescription}
              >
                 {LanguageTranslation("REWARDS_BODY_1", language)}
              </Text>
            </View>
            <View
              style={styles.rowDescription}
            >
              <View
                style={styles.iconDescription}
              >
                <PottedPlant />
              </View>
              <View style={styles.description}>
                <Text
                  numberOfLines={2}
                  style={styles.textDescription}
                >
                  {LanguageTranslation("REWARDS_BODY_2", language)}
                </Text>
              </View>
            </View>
            <View
              style={styles.rowDescription}
            >
              <View
                style={styles.iconDescription}
              >
                <Confetti />
              </View>
              <View style={styles.description}>
                <Text
                  numberOfLines={2}
                  style={styles.textDescription}
                >
                  {LanguageTranslation("REWARDS_BODY_3", language)}
                </Text>
              </View>
            </View>
          </View>
          <View
            style={styles.invitePlaceholder}
          >
            <Text>Invite a friend placeholder </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
export default Reward;
