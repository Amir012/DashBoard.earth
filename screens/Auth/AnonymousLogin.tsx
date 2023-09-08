import { Image, ImageBackground, Text, View } from "react-native";
import React, { useEffect, useState, useRef } from "react";
import * as Localization from "expo-localization";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "services/global";
import Button from "components/Button";
interface Props {
  navigation: any;
}
const AnonymousLogin: React.FC<Props> = ({ navigation }) => {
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
    navigation.navigate("UserInterests");
  };

  const handleSignIn = () => {
    analytics.track("onboarding_sign_in_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_sign_in_clicked",
    });
    navigation.navigate("SignIn");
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
              {LanguageTranslation("ONBOARDING_WELCOME_TITLE", language) ||
                "Climate Solutions\n for Angelenos"}
            </Text>
            <Text style={styles.findText} numberOfLines={3}>
              {LanguageTranslation("ONBOARDING_WELCOME_SUBTITLE", language) ||
                "Find local climate actions you can take to make LA cooler, greener, and more abundant."}
            </Text>
          </View>
        </View>
        <View style={styles.getstarted_container}>
          <TouchableOpacity
            style={styles.button_getStaeted}
            onPress={() => getStartedFun()}
          >
            <Text style={styles.getStarted_text}>
              {LanguageTranslation("ONBOARDING_GET_STARTED", language) ||
                "Get Started"}
            </Text>
          </TouchableOpacity>
         <View style={styles.notLaFlow}>
          <Text style={styles.Login}>{LanguageTranslation("SPLASH_SCREEN_ALREADY_HAVE_ACCOUNT", language)}</Text>
         <TouchableOpacity
            onPress={() => handleSignIn()}
          >
            <Text style={[styles.Login,{textDecorationLine:"underline"}]}>
              {LanguageTranslation("ONBOARDING_LOG_IN", language) ||
                "Login"}
            </Text>
          </TouchableOpacity>
         </View>
        </View>
        <View style={styles.bottomBackgroundLayera}>
          <View style={styles?.notLA}>
            <TouchableOpacity
              style={styles.notLaFlow}
              onPress={handleNonResident}
            >
              <Text
                style={[styles.notLaText, { textDecorationLine: "underline" }]}
              >
                {LanguageTranslation(
                  "ONBOARDING_NOT_AN_LA_RESIDENT",
                  language
                ) || "Don't live in LA ?"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default AnonymousLogin;
