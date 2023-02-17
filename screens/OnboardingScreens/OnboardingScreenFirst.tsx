import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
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

interface Props {
  navigation: any;
}

const OnboardingScreenFirst: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  return (
    <View style={styles.onboardingContainer}>
      <ScrollView>
      <TouchableOpacity
        style={styles.backarrow}
        onPress={() => navigation.goBack()}
      >
        <BackBold />
      </TouchableOpacity>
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
        <ContinueButton onPress={() => navigation.navigate("OnboardingScreenSecond")} lable="Continue" />
        </View>
        </ScrollView>
    </View>
    
  );
};

export default OnboardingScreenFirst;
