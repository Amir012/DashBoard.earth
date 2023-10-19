import { Image, ScrollView, Text, View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../../assets/svg/ProgressBarBeta_2.svg";
import NextIcon from "../../../assets/svg/NextIcon.svg";
import { analyticsService } from "services/analytics";
interface Props {
  navigation: any;
  route: any;
}
const YesForkScreen_1: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const data = route?.params?.data;

  const handleNext = () => {
    if (data === "yes") {
      analyticsService.track({
        event: "MVP_yes_flow_arrow_1_clicked",
        userId: loggedInUserId,
      });
    } else {
      analyticsService.track({
        event: "MVP_no_flow_arrow_1_clicked",
        userId: loggedInUserId,
      });
    }
    navigation.navigate("YesForkScreen_2", { data: data });
  };

  return (
    <View style={styles.main_container_fork}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
      <View style={{ marginTop: "10%", flexDirection: "row" }}>
        <View>
          <TouchableOpacity
            style={styles.back_button_touch}
            onPress={() => navigation.goBack()}
          >
            <BackIcon />
          </TouchableOpacity>
        </View>
        <View style={styles.progrssBar}>
          <ProgressBar width={"94%"} />
        </View>
      </View>
      <View style={styles.text_main_container}>
        <Image
          style={styles.ForkImage}
          resizeMode={"stretch"}
          source={require("../../../assets/images/Fork_Image2.png")}
        />
      </View>
      <View style={{ flex: 1, marginTop: 10 }}>
        <Text style={[styles.list_text_fork_1, styles.main_text]}>
          {data === "yes"
            ? LanguageTranslation("ONBOARDING_YES_1_HEADER", language)
            : LanguageTranslation("ONBOARDING_NO_1_HEADER", language)}
        </Text>
        <Text style={[styles.fork_body_main, styles.main_text]}>
          {data === "yes"
            ? LanguageTranslation("ONBOARDING_YES_1_BODY", language)
            : LanguageTranslation("ONBOARDING_NO_1_BODY", language)}
        </Text>
      </View>
      </ScrollView>
      <View style={styles.Next_button_fork3}>
        <TouchableOpacity
          style={styles.next_Icon}
          onPress={handleNext}
        >
          <NextIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default YesForkScreen_1;
