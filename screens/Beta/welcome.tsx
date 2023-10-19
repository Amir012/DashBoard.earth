import { Image, ScrollView, Text, View, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import * as Localization from "expo-localization";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { analytics, analyticsService } from "services/analytics";
import { storageService } from "services/storage";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../assets/svg/CompostProgressBar.svg";
interface Props {
  navigation: any;
}
const BetaWelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const dictionary = [
    {
      index: 1,
      image: require("../../assets/images/Check.png"),
      description: "WELCOME_LIST_1",
    },
    {
      index: 2,
      image: require("../../assets/images/SketchLogo.png"),
      description: "WELCOME_LIST_2",
    },
    {
      index: 3,
      image: require("../../assets/images/Leaf.png"),
      description: "WELCOME_LIST_3",
    },
    {
      index: 4,
      image: require("../../assets/images/Wrench.png"),
      description: "WELCOME_LIST_4",
    },
  ];
  useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem("Language").then(async (data) => {
      if (isMounted) {
        if (data) {
          if (data === "en" || data.toLocaleLowerCase() === "en-us") {
            await AsyncStorage.setItem("Language", "en-us");
          } else {
            await AsyncStorage.setItem("Language", "es-mx");
          }
        } else {
          Localization.getLocalizationAsync()?.then(async (response) => {
            const spanish = response?.locale?.substring(0, 2);
            if (spanish === "es") {
              await AsyncStorage.setItem("Language", "es-mx");
            } else {
              await AsyncStorage.setItem("Language", "en-us");
            }
          });
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleGetStarted = async() => {
    await storageService.setClimateInterest(JSON.stringify(["SURPRISE"]));
    analyticsService.track({event: "MVP_welcome_screen_CTA_clicked", userId: loggedInUserId});
    navigation.navigate("Fork");
  }

  return (
    <View style={styles.mainContainer}>
      <ScrollView style={{marginBottom:50}}>
      <View style={styles.welcome_compost_header}>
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
        <Image
          source={require("../../assets/images/DustBin.gif")}
          style={styles.BinLogo}
          resizeMode="contain"
        />
        <View style={styles.textView}>
          <Text style={styles.beta_welcome_header}>
            {LanguageTranslation("WELCOME_HEADER", language)}
          </Text>
          <Text style={styles.beta_welcome_header_2}>
            {LanguageTranslation("WELCOME_HEADER_DESCRIPTION", language)}
          </Text>
        </View>
        {dictionary?.map((item) => (
          <View
            style={{
              flexDirection: "row",
              alignItems:'center',
              paddingHorizontal: 18,
              paddingVertical: 10,
            }}
          >
            <LinearGradient
              style={styles.button_getStaeted}
              locations={[0, 1]}
              colors={[Colors.welcome_gradient, Colors.welcome_gradient_2]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View
                style={[styles.beta_button]}
              >
                <Image style={{ height: 24, width: 24 }} source={item?.image} />
              </View>
            </LinearGradient>
            <View style={styles.text_container}>
              <Text style={styles.welcome_detail_text}>
                {LanguageTranslation(item?.description, language)}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={[styles.termsCondition_view_compost,{justifyContent:'center'}]}>
          <View style={styles.get_started}>
              <TouchableOpacity
                style={styles.Climate_button}
                onPress={handleGetStarted}
              >
                <Text style={styles.getStarted_text_beta}>
                  {LanguageTranslation("WELCOME_CTA", language)}
                </Text>
              </TouchableOpacity>
          </View>
        </View>
    </View>
  );
};

export default BetaWelcomeScreen;
