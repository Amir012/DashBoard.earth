import { Image, ImageBackground, Text, View } from "react-native";
import React, { useEffect } from "react";
import * as Localization from "expo-localization";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, NonCompostFlow } from "services/state";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { storageService } from "services/storage";
import Config from "react-native-config";
import BlurButton from "components/BlurButton";
import * as Application from "expo-application";
import Constants from "expo-constants";

interface Props {
  navigation: any;
}
const AnonymousLogin: React.FC<Props> = ({ navigation }) => {
  const setNonCompostFlow = useSetRecoilState(NonCompostFlow);
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();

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

  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };

  const getStartedFun = () => {
    analytics.track("get_started_clicked");
    Segment?.cio?.trackAnonymous({
      name: "get_started_clicked",
    });
    setNonCompostFlow(true);
    navigation.navigate("UserInterests");
  };

  const handleSignIn = async () => {
    setNonCompostFlow(true);
    await storageService.setClimateInterest(JSON.stringify(["SURPRISE"]));
    navigation.navigate("CompostSignInScreen");
  };

  const handleJoinCompost = () => {
    analyticsService.track({ event: "splash_screen_MVP_CTA_clicked" });
    setNonCompostFlow(false);
    navigation.navigate("BetaWelcomeScreen");
  };

  return (
    <ImageBackground
      source={require("../../assets/images/Neighborhood_background.png")}
      style={styles.main_container}
      resizeMode="stretch"
    >
      <View style={styles.main_container}>
        <Image
          source={require("../../assets/images/DBE_Logo.png")}
          style={styles.LogoDefault}
        />
        <View>
          <View style={styles.textView}>
            <Text style={styles.WelcomeText}>
              {LanguageTranslation("ENTRY_HEADER", language) ||
                "Climate Solutions\n for Angelenos"}
            </Text>
            <Text style={styles.findText} numberOfLines={4}>
              {LanguageTranslation("ENTRY_SUBHEADER", language) ||
                "Take measurable climate actions in LA (like composting) and earn rewards along the way to making LA cooler, greener, and more resilient."}
            </Text>
          </View>
        </View>
        <View style={styles.bottomBackgroundLayera}>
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
                onPress={handleJoinCompost}
              >
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text style={styles.getStarted_text_button}>
                    {LanguageTranslation("ENTRY_JOIN_COMPOST", language) ||
                      "Get Started"}
                  </Text>
                </View>
              </TouchableOpacity>
            </LinearGradient>
            {/* This is how we handle borderRadius on Android, i.e, by wrapping blur view in a parent view */}
            <BlurButton onPress={getStartedFun}>
              <Text style={styles.explore_text}>
                {LanguageTranslation("ENTRY_CORE_APP", language) ||
                  "Get Started"}
              </Text>
            </BlurButton>
            <View style={styles.notLaFlow}>
              <Text style={styles.Login}>
                {LanguageTranslation("ENTRY_ALREADY_HAVE_AN_ACCOUNT", language)}
              </Text>
              <TouchableOpacity onPress={() => handleSignIn()}>
                <Text
                  style={[styles.Login, { textDecorationLine: "underline" }]}
                >
                  {LanguageTranslation("ENTRY_LOG_IN", language) || "Login"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles?.notLA}>
            <TouchableOpacity
              style={styles.notLaFlow}
              onPress={handleNonResident}
            >
              <Text
                style={[styles.notLaText, { textDecorationLine: "underline" }]}
              >
                {LanguageTranslation("ENTRY_NOT_AN_LA_RESIDENT", language) ||
                  "Don't live in LA ?"}
              </Text>
            </TouchableOpacity>
            {Config.ENVIRONMENT === "staging" ? (
              <View style={{ backgroundColor: "#FFFF", alignItems: 'center' }}>
                <Text style={{}}>
                  Staging {Application.nativeApplicationVersion}{" "}
                  {Application.nativeBuildVersion}{" "}
                  {Constants.manifest?.releaseChannel}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default AnonymousLogin;
