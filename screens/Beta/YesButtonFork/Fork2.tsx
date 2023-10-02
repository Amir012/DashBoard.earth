import { Image, Text, View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../../assets/svg/ProgressBarBeta_3.svg";
import NextIcon from "../../../assets/svg/NextIcon.svg";
import { analyticsService } from "services/analytics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ACCESS_TOKEN } from "services/storage";
interface Props {
  navigation: any;
  route: any;
}
const YesForkScreen_2: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const data = route?.params?.data;
  const handleNavigation = () => {
    if (data === "yes") {
      (async()=>{
        const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
        if(token){
          navigation.reset({
            index: 0,
            routes: [{ name: "CompostRoot" }],
          });
        }
        else{
          navigation.navigate("BetaSocialSignUp");
        }
      })();
      analyticsService.track({
        event: "MVP_yes_flow_arrow_2_clicked",
      });
    } else {
      analyticsService.track({
        event: "MVP_no_flow_arrow_2_clicked",
      });
      navigation.navigate("YesForkScreen_3");
    }
  };
  return (
    <View style={styles.main_container_fork}>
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
          source={require("../../../assets/images/Fork_Image3.png")}
        />
      </View>
      <View style={{ flex: 1, marginTop: 10 }}>
        <Text style={[styles.fork_body_2, styles.main_text]}>
          {data === "yes"
            ? LanguageTranslation("ONBOARDING_YES_2_BODY_P1", language)
            : LanguageTranslation("ONBOARDING_NO_BODY_1", language)}
        </Text>
        <Text style={[styles.fork_body_2, styles.main_text]}>
          {data === "yes"
            ? LanguageTranslation("ONBOARDING_YES_2_BODY_P2", language)
            : LanguageTranslation("ONBOARDING_NO_BODY_2", language)}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.Next_button}>
          <TouchableOpacity style={styles.next_Icon} onPress={handleNavigation}>
            <NextIcon />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default YesForkScreen_2;
