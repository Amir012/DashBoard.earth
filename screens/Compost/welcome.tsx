import {
  Image,
  Text,
  View,
  TouchableOpacity,
  Platform,
} from "react-native";
import React, { useEffect } from "react";
import * as Localization from "expo-localization";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";
import { FIREBASE_VERSION, storageService } from "services/storage";
import { ScrollView } from "react-native-gesture-handler";
import { remoteConfigService } from "services/remoteConfig";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  navigation: any;
}
const BetaWelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const secondExperiment = remoteConfigService.getString("Onboarding_1");
  const dictionary = [
    {
      index: 1,
      image: require("../../assets/images/SketchLogo.png"),
      description: "COMPOST_INTRO_BULLET_1",
    },
    {
      index: 2,
      image: require("../../assets/images/SketchLogo.png"),
      description: "COMPOST_INTRO_BULLET_2",
    },
    {
      index: 3,
      image: require("../../assets/images/SketchLogo.png"),
      description: "COMPOST_INTRO_BULLET_3",
    },
  ];
  const handleClimateNavigation = () => {
    analyticsService.track({
      event: "clicked_explore_from_track_tab_onboarding",
      userId: loggedInUserId,
    });
    navigation.replace("CompostRoot", {
      screen: "Explore",
    });
  };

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

  const handleGetStarted = async () => {
    await storageService.setClimateInterest(JSON.stringify(["SURPRISE"]));
    analyticsService.track({
      event: "MVP_welcome_screen_CTA_clicked",
      userId: loggedInUserId,
    });
    navigation.navigate("CompostOnboardingForkScreen");
  };
  
  useEffect(() => {
    const setFirebaseVersionAndUserProfile = async () => {
      const currentFirebaseVersion = await storageService.getFirebaseVersion();
  
      if (!currentFirebaseVersion) {
        // If currentFirebaseVersion is null, set the new version
        await storageService.setFirebaseVersion(secondExperiment);
  
        // Call setCioUserProfile only if the value was null
        analyticsService.setCioUserProfile(loggedInUserId, {
          firebase_variable: secondExperiment || "",
          email: loggedInUserId,
        });
      }
    };
  
    setFirebaseVersionAndUserProfile();
  }, [secondExperiment, loggedInUserId]);

  return (
    <SafeAreaView
      style={[
        styles.main_conatiner_Fork_1,
        { paddingTop: Platform.OS === "ios" ? "11%" : "15%" },
      ]}
    >
      <ScrollView bounces={false}>
        <Image
          source={require("../../assets/images/DustBin.gif")}
          style={styles.BinLogo}
          resizeMode="contain"
        />
        <View style={styles.textView}>
          <Text style={styles.beta_welcome_header_2}>
            {LanguageTranslation("COMPOST_INTRO_HEADER", language) ||
              "Log your compost and earn rewards!"}
          </Text>
        </View>
        {dictionary?.map((item) => (
          <View
            key={item?.index}
            style={styles.description_container}
          >
            <LinearGradient
              style={styles.button_getStaeted}
              locations={[0, 1]}
              colors={[Colors.welcome_gradient, Colors.welcome_gradient_2]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={[styles.beta_button]}>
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
        <View style={{ marginBottom: 96 }}></View>
        <TouchableOpacity
          style={styles.Climate_button}
          onPress={handleGetStarted}
        >
          <Text style={styles.getStarted_text_beta}>
            {LanguageTranslation("COMPOST_INTRO_CTA", language) ||
              "Get started"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.climate_view}
          onPress={handleClimateNavigation}
        >
          <Text style={styles.explore_climate}>
            {LanguageTranslation("COMPOST_INTRO_OTHER_ACTIONS", language) ||
              "Explore other climate actions"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
export default BetaWelcomeScreen;