import { Image, Text, View, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../assets/svg/ProgressBarBeta_1.svg";
import { analyticsService } from "services/analytics";
import CustomHeader, { Progress } from "./components/HeaderComponent";
import { SafeAreaView } from "react-native-safe-area-context";
interface Props {
  navigation: any;
}
const Fork: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const handleSomtimes = () => {
    analyticsService.setMixpanelUserProfile({
      composter: "sometimes",
    });
    if (loggedInUserId) {
      analyticsService.setCioUserProfile(loggedInUserId, {
        composter: "sometimes",
      });
    }
    analyticsService.track({
      event: "MVP_question_screen_sometimes_clicked",
      userId: loggedInUserId,
    });

    navigation.navigate("YesForkScreen_1", { data: "no" });
  };

  const handleNo = () => {
    analyticsService.setMixpanelUserProfile({
      composter: "no",
    });
    if (loggedInUserId) {
      analyticsService.setCioUserProfile(loggedInUserId, {
        composter: "no",
      });
    }
    analyticsService.track({
      event: "MVP_question_screen_no_clicked",
      userId: loggedInUserId,
    });

    navigation.navigate("YesForkScreen_1", { data: "no" });
  };

  const handleYes = () => {
    analyticsService.setMixpanelUserProfile({
      composter: "yes",
    });
    if (loggedInUserId) {
      analyticsService.setCioUserProfile(loggedInUserId, {
        composter: "yes",
      });
    }
    analyticsService.track({
      event: "MVP_question_screen_yes_clicked",
      userId: loggedInUserId,
    });

    navigation.navigate("YesForkScreen_1", { data: "yes" });
  };

  return (
    <SafeAreaView style={styles.main_conatiner_Fork_1}>
      <CustomHeader
        onBackPress={() => {
          navigation.goBack();
        }}
        headerProgress={Progress.firstStep}
      />
      <ScrollView style={styles.main_container_fork} bounces={false}>
        <View style={styles.text_main_container}>
          <Image
            style={{ height: 183, width: "100%", borderRadius: 12 }}
            source={require("../../assets/images/Fork_Image.png")}
            resizeMode={"stretch"}
          />
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={[styles.list_text_fork_heading, styles.main_text]}>
            {LanguageTranslation("FORK_HEADER", language)}
          </Text>
          <Text style={[styles.fork_body_main, styles.main_text]}>
            {LanguageTranslation("FORK_BODY", language)}
          </Text>
        </View>
        <View style={styles.fork_button_container}>
          <TouchableOpacity onPress={handleNo} style={styles.fork_button}>
            <Text style={styles.beta_button_text}>
              {LanguageTranslation("FORK_ANSWER_1", language)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleYes}
            style={[styles.fork_button, { marginLeft: 10 }]}
          >
            <Text style={styles.beta_button_text}>
              {LanguageTranslation("FORK_ANSWER_2", language)}
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={handleSomtimes}
          style={styles.fork_button_something}
        >
          <Text style={styles.beta_button_text}>
            {LanguageTranslation("FORK_ANSWER_3", language)}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Fork;
