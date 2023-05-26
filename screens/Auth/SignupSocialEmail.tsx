import { Image, ImageBackground, ScrollView, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import HeaderLanguage from "components/HeaderLanguage";
import SelectLanguageModal from "components/SelectLanguageModal";
import Typography from "constants/Typography";
import { TouchableOpacity } from "react-native-gesture-handler";
import { EsTermsURI, termsURI } from "services/links";
import { styles } from "./styles";
import { LOGIN } from "modules/Auth";
import { useMutation } from "@apollo/client";
import { ACCESS_TOKEN } from "services/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

const OnboardingDefaultFlow = ({ navigation }) => {
  const [languageSelection, setLanguageSelection] = useState(false);
  const [defaultLanguage, setDefaultLanguage] = useState();
  const language = useRecoilValue(LanguageData);
  const handleLanguage = () => {
    setLanguageSelection(true);
  };
  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
  };
  useEffect(() => {
    (async () => {
      let selectedLanguage = await AsyncStorage.getItem("Language");
      setDefaultLanguage(selectedLanguage);
    })();
  }, [loginResponseSimple]);

  const [login, { data: loginResponseSimple }] = useMutation(LOGIN);

  const handleSignin = () => {
    login({
      variables: {
        email: "Joris+1001@dashboard.earth",
        password: "rfhbHFRV@8GEz5",
      },
    })
      .then(async (result) => {
        const accessToken = result?.data?.login?.apiToken?.accessToken;
        const userId = result?.data?.login?.apiToken?.userId;
        if (accessToken && userId) {
          await AsyncStorage.setItem(
            ACCESS_TOKEN,
            result?.data?.login?.apiToken?.accessToken
          );
          await AsyncStorage.setItem(
            "USER_ID",
            result?.data?.login?.apiToken?.userId
          );
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
          navigation.replace("Root");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };
  return (
    <View style={styles.containerSignupSocialEmail}>
      <ScrollView>
        <Image
          style={styles.ImageContainer}
          source={require("../../assets/images/LongProgram.png")}
        />
        <View style={styles.LanguageContainer}>
          <HeaderLanguage
            right
            title={"DASHBOARD.EARTH"}
            onPressLangugae={handleLanguage}
          />
          <SelectLanguageModal
            Visibility={languageSelection}
            Navigation={navigation}
            onPressBack={() => {
              setLanguageSelection(false);
            }}
          />
        </View>
        <Image
          source={require("../../assets/images/DBE_Logo.png")}
          style={styles.LogoDefault}
        />
        <View style={styles.textView}>
          <Text style={styles.WelcomeText}>
            {LanguageTranslation("ONBOARDING_WELCOME_TITLE", language) ||
              "Welcome to Dashboard.Earth,"}
          </Text>
          <Text style={styles.GuideForClimateText}>
            {LanguageTranslation("ONBOARDING_WELCOME_SUBTITLE", language) ||
              "your guide to climate action in LA"}
          </Text>

          <Text style={[styles.findText, styles.findInertext]}>
            {LanguageTranslation("ONBOARDING_WELCOME_SUBTITLE_TWO", language) ||
              "Find climate actions with rewards and incentives in your area."}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => handleSignin()}
          activeOpacity={0.6}
          style={styles.StartedButton}
        >
          <Text style={styles.StartedButtonText}>
            {LanguageTranslation("ONBOARDING_WELCOME_CTA", language)}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate("SignIn")}
          activeOpacity={0.6}
          style={styles.loginButton}
        >
          <Text style={{ ...Typography.hyperLinkSmall }}>
            {LanguageTranslation("ONBOARDING_WELCOME_SIGNED_UP", language)}

            <Text style={{ textDecorationLine: "underline" }}>
              {LanguageTranslation("LOG_IN", language)}
            </Text>
          </Text>
        </TouchableOpacity>

        <ImageBackground
          resizeMode="cover"
          style={{ height: 300 }}
          source={require("../../assets/images/signUpBG.png")}
        >
          <Text style={styles.termCondition}></Text>
          <Text onPress={() => handleTermsPress()} style={styles.termCondition}>
            {LanguageTranslation(" email_password_terms", language)}
          </Text>
        </ImageBackground>
      </ScrollView>
    </View>
  );
};

export default OnboardingDefaultFlow;
