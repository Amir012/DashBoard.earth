import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import Colors from "constants/Colors";
import BackBold from "../../assets/svg/BackBold.svg";
import Takeaction from "../../assets/svg/Takeaction.svg";
import Mobile from "../../assets/svg/Mobile.svg";
import Flower from "../../assets/svg/flower.svg";
import { styles } from "./styles";
import ContinueButton from "./components/ContinueButton";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useRecoilValue } from "recoil";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import Constants from "expo-constants";
interface Props {
  navigation: any;
}

const OnboardingScreenFirst: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  return (
    <View style={styles.onboardingContainer}>
      <ScrollView>
        <TouchableOpacity
          style={styles.backarrow}
          onPress={() => navigation.goBack()}
        >
          <BackBold />
        </TouchableOpacity>
            <View>

    {Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
            "https://api.stage.dbe.la/graphql" ||
          Constants?.manifest?.extra?.API_URL ===
            "https://api.stage.dbe.la/graphql" ? (
            <Text style={styles.titleText}>Stage-DB Sprint33 (3 Feb)</Text>
          ) : null}
</View>
        <View style={styles.inerContainer}>
          <Text style={styles.actionTrack}>
            {LanguageTranslation("ONBOARDING_SCREEN_TAKE_ACTION", language) ||
              "Take action."}
          </Text>
          <Takeaction />
        </View>
        <View style={styles.inerContainer}>
          <Mobile />
          <Text style={[styles.actionTrack, { paddingLeft: 30 }]}>
            {LanguageTranslation("ONBOARDING_SCREEN_TRACK_IMPACT", language) ||
              "Track impact."}
          </Text>
        </View>
        <View style={styles.inerContainer1}>
          <Text style={styles.actionTrack}>
            {LanguageTranslation("ONBOARDING_SCREEN_GET_REWARDED", language) ||
              "Get rewarded."}
          </Text>
          <Flower />
        </View>
        <View style={styles.continueBtnContainer}>
          <ContinueButton
            onPress={() => {
              analytics.track("onboarding_take_action_complete");
              Segment?.cio?.trackAnonymous({
                name: "onboarding_take_action_complete",
              });
              navigation.navigate("OnboardingScreenSecond");
            }}
            lable={
            LanguageTranslation(
              "ONBOARDING_SCREEN_CONTINUE_BUTTON",
              language
            ) || "Continue"
          }
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default OnboardingScreenFirst;
