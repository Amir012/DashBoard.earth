import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import Colors from "constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import BackIcon from "../../../assets/svg/Close.svg";
import { storageService } from "services/storage";
import { analyticsService } from "services/analytics";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  navigation: any;
  route: any;
}

const CompostSwap: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const handleNavigation = async () => {
    analyticsService.track({
      event: "clicked_main_app_from_MVP",
      userId: loggedInUserId,
    });
    await storageService.setCompostMVP("false");
    navigation.replace("Root", {
      screen: "Home",
      params: {
        screen: "HomeScreen",
      },
    });
  };

  return (
    <SafeAreaView style={styles.main_Container}>
      <View style={styles.subcontainer}>
        <TouchableOpacity
          style={styles.back_button_touch}
          onPress={() => navigation.goBack()}
        >
          <BackIcon />
        </TouchableOpacity>
      </View>
      <View style={styles.sub_container_2}>
        <Image
          style={{ height: 80, width: 80 }}
          source={require("../../../assets/images/DBE_Logo.png")}
        />
        <View style={styles.subText1}>
          <Text style={styles.title_text}>
            {LanguageTranslation("MVP_SWITCH_TO_CORE_APP_HEADER", language) ||
              "Swap your app experience"}
          </Text>
        </View>
        <Text style={styles.swap_description}>
          {LanguageTranslation("MVP_SWITCH_TO_CORE_APP_BODY", language) ||
            "Thank you for checking out our newest composting experience. You can come back to log your composting or earn rewards at anytime."}
        </Text>
        <View style={styles.getstarted_container}>
          <LinearGradient
            style={styles.button_getStaeted}
            locations={[0, 0.7, 1]}
            colors={[
              Colors.get_started_gradient_1,
              Colors.get_started_gradient_2,
              Colors.get_started_gradient_3,
            ]}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0.5 }}
          >
            <TouchableOpacity
              style={[styles.beta_button_1, { backgroundColor: "#FFFFFF" }]}
              onPress={() => handleNavigation()}
            >
              <View style={{ flex: 1, justifyContent: "center" }}>
                <Text style={styles.getStarted_text_button}>
                  {LanguageTranslation(
                    "MVP_SWITCH_TO_CORE_APP_CTA",
                    language
                  ) || "GO BACK TO MAIN APP"}
                </Text>
              </View>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default CompostSwap;
