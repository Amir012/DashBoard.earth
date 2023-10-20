import { Image, Text, View, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../assets/svg/ProgressBarBeta_1.svg";
import { analyticsService } from "services/analytics";
interface Props {
  navigation: any;
}
const Fork: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const handleSomtimes = () => {
    analyticsService.setMxpanelUserProfile({
      already_composting: "sometimes",
    });
    if (loggedInUserId) {
      analyticsService.setCioUserProfile(loggedInUserId, {
        already_composting: "sometimes",
      });
    }
    analyticsService.track({
      event: "MVP_question_screen_sometimes_clicked",
      userId: loggedInUserId,
    });

    navigation.navigate("YesForkScreen_1", { data: "no" });
  };

  const handleNo = () => {
    analyticsService.setMxpanelUserProfile({
      already_composting: "no",
    });
    if (loggedInUserId) {
      analyticsService.setCioUserProfile(loggedInUserId, {
        already_composting: "no",
      });
    }
    analyticsService.track({
      event: "MVP_question_screen_no_clicked",
      userId: loggedInUserId,
    });

    navigation.navigate("YesForkScreen_1", { data: "no" });
  };

  const handleYes = () => {
    analyticsService.setMxpanelUserProfile({
      already_composting: "yes",
    });
    if (loggedInUserId) {
      analyticsService.setCioUserProfile(loggedInUserId, {
        already_composting: true,
      });
    }
    analyticsService.track({
      event: "MVP_question_screen_yes_clicked",
      userId: loggedInUserId,
    });

    navigation.navigate("YesForkScreen_1", { data: "yes" });
  };

  return (
    <ScrollView style={styles.main_container_fork} bounces={false}>
      <View style={styles.header_container}>
        <View>
          <TouchableOpacity
            style={styles.back_button_touch}
            onPress={() => navigation.goBack()}
          >
            <BackIcon />
          </TouchableOpacity>
        </View>
        <View style={{ justifyContent: "center", paddingLeft: "7%", flex: 1 }}>
          <ProgressBar width={"94%"} />
        </View>
      </View>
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
      <TouchableOpacity onPress={handleSomtimes} style={styles.fork_button_something}>
          <Text style={styles.beta_button_text}>
            {LanguageTranslation("FORK_SOME_TIMES", language)||"Sometimes"}
          </Text>
        </TouchableOpacity>
    </ScrollView>
  );
};

export default Fork;
