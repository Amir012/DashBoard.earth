import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  View,
} from "react-native";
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
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, afterAuthDataState } from "services/state";
import { LoggedInUserId } from "services/state";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "services/global";
import SearchableDropdown from "react-native-searchable-dropdown";
import Icon from "react-native-vector-icons/FontAwesome";
import Colors from "constants/Colors";
import { LA } from "../../components/Neighborhood";
import { KeyboardAvoidingView } from "react-native";
interface Props {
  navigation: any;
}
const AnonymousLogin: React.FC<Props> = ({ navigation }) => {
  const [languageSelection, setLanguageSelection] = useState(false);
  const [defaultLanguage, setDefaultLanguage] = useState();
  const [selectedLocation, setSelectedLocation] = useState();
  const [isDropdownActive, setIsDropdownActive] = useState(false);
  const [locationItem, setLocationItem] = useState("");

  const language = useRecoilValue(LanguageData);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const { Segment } = useSegment();
  const [login, { data: loginResponseSimple }] = useMutation(LOGIN);
  const setAuthData = useSetRecoilState(afterAuthDataState);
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

  const handleSignin = (item: any) => {
    setSelectedLocation(item);
    setAuthData(null);
    global.afterAuth = false;
    login({
      variables: {
        email: "Joris+1001@dashboard.earth",
        password: "rfhbHFRV@8GEz5",
      },
    })
      .then(async (result) => {
        const accessToken = result?.data?.login?.apiToken?.accessToken;
        const userId = result?.data?.login?.apiToken?.userId;
        analytics.track("get_started_clicked");
        Segment?.cio?.trackAnonymous({
          name: "get_started_clicked",
        });
        Segment?.cio?.track(userId, {
          name: "user_neighborhood",
          data: {
            neighborhood: item?.neighborhood,
          },
        });
        analytics.track("user_neighborhood", {
          neighborhood: item?.neighborhood,
        });
        Segment?.cio?.identify(userId, {
          email: "Joris+1001@dashboard.earth",
          neighborhood: item?.neighborhood,
        });
        analytics.getPeople().set({
          neighborhood: item?.neighborhood,
        });
        if (accessToken && userId) {
          setUserId(userId);
          await AsyncStorage.setItem("LAT", item?.coords?.lat);
          await AsyncStorage.setItem("LNG", item?.coords?.lng);
          await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
          await AsyncStorage.setItem("USER_ID", userId);
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
        }
        navigation.reset({
          index: 0,
          routes: [{ name: "Loading" }],
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };
  const adressDropdownEfact = (item: boolean) => {
    setIsDropdownActive(item);
  };

  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };
  const handleScreenPress = () => {
    Keyboard.dismiss();
    setSelectedLocation(null);
    setIsDropdownActive(false);
  };
  return (
    <TouchableWithoutFeedback onPress={handleScreenPress}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "android" ? "height" : undefined}
        keyboardVerticalOffset={Platform.OS === "android" ? -230 : 0}
        enabled
      >
        <View style={styles.containerSignupSocialEmail}>
          <View>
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
          </View>
          <View>
            <View style={styles.textView}>
              <Text style={styles.WelcomeText}>
                {LanguageTranslation("ONBOARDING_WELCOME_TITLE", language) ||
                  "Welcome to Dashboard.Earth"}
              </Text>
              <Text style={[styles.findText, styles.findInertext]}>
                {LanguageTranslation("ONBOARDING_WELCOME_SUBTITLE", language) ||
                  "Find climate actions with rewards and incentives in your area."}
              </Text>
            </View>
            <View
              style={[
                styles.dropdownContainer,
                {
                  backgroundColor: isDropdownActive
                    ? Colors.warmNaturalType
                    : Colors.lightGreen,
                },
              ]}
            >
              {!isDropdownActive && (
                <View
                  style={{
                    padding: 20,
                  }}
                >
                  <Icon name="search" size={20} color={Colors.black} />
                </View>
              )}

              <SearchableDropdown
                onItemSelect={(item: any) => handleSignin(item)}
                containerStyle={{
                  padding: 5,
                  flex: 1,
                }}
                selectedItems={selectedLocation}
                itemTextStyle={styles.itemText}
                items={LA}
                textInputStyle={styles.textInputContainer}
                itemsContainerStyle={styles.itemContainer}
                placeholder={
                  LanguageTranslation(
                    "ONBOARDING_FIND_YOUR_NEIGHBORHOOD",
                    language
                  ) || "Find your neighborhood"
                }
                itemStyle={{
                  padding: 10,
                }}
                resetValue={false}
                placeholderTextColor={Colors.black}
                textInputProps={{
                  placeholder:
                    LanguageTranslation(
                      "ONBOARDING_FIND_YOUR_NEIGHBORHOOD",
                      language
                    ) || "Find your neighborhood",
                  underlineColorAndroid: "transparent",
                  style: {
                    paddingVertical: 15,
                    color: Colors.black,
                    ...Typography.ButtonCopy,
                    borderBottomWidth: isDropdownActive ? 0.2 : 0,
                    width: "100%",
                    paddingHorizontal: 10,
                  },
                }}
                underlineColorAndroid="transparent"
                onFocus={() => adressDropdownEfact(true)}
                onBlur={() => adressDropdownEfact(false)}
                onChangeText={(text: any) => setLocationItem(text)}
                listProps={{
                  nestedScrollEnabled: true,
                }}
              />
            </View>

            <View style={{ zIndex: 0, top: 120 }}>
              <TouchableOpacity
                style={styles.notLaFlow}
                onPress={handleNonResident}
              >
                <Text
                  style={{
                    ...Typography.Bodyregular,
                  }}
                >
                  {LanguageTranslation(
                    "ONBOARDING_NOT_AN_LA_RESIDENT",
                    language
                  ) || "Don't live in LA?"}
                </Text>
                <Text style={{ textDecorationLine: "underline" }}>
                  {LanguageTranslation(
                    "ONBOARDING_NOT_AN_LA_RESIDENT_CLICK_HERE",
                    language
                  ) || "Click here"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={{
              marginTop: Dimensions.get("window").height > 800 ? 155 : 0,
              zIndex: -1,
              height: 300,
              width: "100%",
              flex: 1,
              justifyContent: "flex-end",
            }}
          >
            <ImageBackground
              resizeMode="stretch"
              style={{ height: 230 }}
              source={require("../../assets/images/signUpBG.png")}
            >
              <View
                style={{
                  position: "absolute",
                  bottom: 80,
                  paddingHorizontal: 60,
                  alignSelf: "center",
                  flex: 1,
                  justifyContent: "flex-end",
                }}
              >
                <Text numberOfLines={2} style={[styles.termCondition]}>
                  {LanguageTranslation("email_password_terms", language)}
                </Text>
                <Text
                  numberOfLines={2}
                  onPress={handleTermsPress}
                  style={[
                    styles.termCondition,
                    { textDecorationLine: "underline" },
                  ]}
                >
                  {LanguageTranslation("T&C", language)}
                </Text>
              </View>
            </ImageBackground>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

export default AnonymousLogin;
