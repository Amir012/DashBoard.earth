import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import HeaderLanguage from "components/HeaderLanguage";
import SelectLanguageModal from "components/SelectLanguageModal";
import Typography from "constants/Typography";
import { TouchableOpacity } from "react-native-gesture-handler";
import { EsTermsURI, termsURI } from "services/links";
import { styles } from "./styles";
import { CURRENT_USER_DATA, LOGIN } from "modules/Auth";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { ACCESS_TOKEN } from "services/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData } from "services/state";
import { LoggedInUserId } from "services/state";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "services/global";
import SearchableDropdown from "react-native-searchable-dropdown";
import Icon from "react-native-vector-icons/FontAwesome";
import Colors from "constants/Colors";
import { LA } from "../../components/Neighborhood";
import { GET_USER_LOCATION } from "modules/Program";
import {
  CREATE_USER_LOCATION,
  UPDATE_USER_SETTINGS,
  USER_LOCATION_TYPE,
} from "modules/Actions";
interface Props {
  navigation: any;
}
const AnonymousLogin: React.FC<Props> = ({ navigation }) => {
  const [languageSelection, setLanguageSelection] = useState(false);
  const [defaultLanguage, setDefaultLanguage] = useState();
  const [selectedLocation, setSelectedLocation] = useState();
  const [isDropdownActive, setIsDropdownActive] = useState(false);
  const [locationTypeId, setLocationTypeId] = useState<any>(null);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const language = useRecoilValue(LanguageData);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const { Segment } = useSegment();
  const [login, { data: loginResponseSimple }] = useMutation(LOGIN);
  const [UpdateUserSetting] = useMutation(UPDATE_USER_SETTINGS);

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

    global.afterAuth = false;
    login({
      variables: {
        email: "Joris+1001@dashboard.earth",
        password: "rfhbHFRV@8GEz5",
      },
    })
      .then(async (result) => {
        analytics.track("get_started_clicked");
        Segment?.cio?.trackAnonymous({
          name: "get_started_clicked",
        });
        const accessToken = result?.data?.login?.apiToken?.accessToken;
        const userId = result?.data?.login?.apiToken?.userId;
        if (accessToken && userId) {
          setUserId(userId);
          await AsyncStorage.setItem("LAT", item?.coords?.lat);
          await AsyncStorage.setItem("LNG", item?.coords?.lng);
          await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
          await AsyncStorage.setItem("USER_ID", userId);
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
          const location1 = await AsyncStorage.getItem("LAT");
          const location2 = await AsyncStorage.getItem("LNG");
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

  return (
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
            <Icon
              name="search"
              size={20}
              color={Colors.iconGray}
              style={{ paddingHorizontal: 30 }}
            />
          )}

          <SearchableDropdown
            onTextChange={(text: any) => setSelectedLocation(text)}
            onItemSelect={(item: any) => handleSignin(item)}
            selectedItems={selectedLocation}
            onPress={(item: any) => alert("Testing")}
            containerStyle={styles.ContainerDrop}
            textInputStyle={{
              padding: 12,
              color: Colors.black,
              ...Typography.ButtonCopy,
            }}
            itemStyle={styles.ItemstyleDropdown}
            itemTextStyle={styles.itemTextDropdown}
            itemsContainerStyle={styles.dropdownItemContainer}
            items={LA}
            placeholder="Find your neighborhood"
            placeholderTextColor={Colors.black}
            underlineColorAndroid="transparent"
            onFocus={() => adressDropdownEfact(true)}
            onBlur={() => adressDropdownEfact(false)}
          />
        </View>

        {/* <TouchableOpacity
          onPress={() => handleSignin()}
          activeOpacity={0.6}
          style={styles.StartedButton}
        >
          <Text style={styles.StartedButtonText}>
            {LanguageTranslation("ONBOARDING_WELCOME_CTA", language)}
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("SignIn", { backIcon: true });
          }}
          activeOpacity={0.6}
          style={styles.loginButton}
        >
          <View
            style={{
              flexDirection: "row",
            }}
          >
            <Text style={{ ...Typography.hyperLinkSmall }}>
              {`${LanguageTranslation(
                "ONBOARDING_WELCOME_SIGNED_UP",
                language
              )} `}
            </Text>
            <View
              style={[
                styles.login_link_AnonymousUser_modal,
                { marginTop: Platform.OS === "android" ? -2 : 0 },
              ]}
            >
              <Text>{LanguageTranslation("LOG_IN", language)}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <View
        style={{
          marginTop: Dimensions.get("window").height > 800 ? 155 : 0,
          zIndex: -1,
          height: 300,
          width: "100%",
        }}
      >
        <ImageBackground
          resizeMode="cover"
          style={{ height: 300 }}
          source={require("../../assets/images/signUpBG.png")}
        >
          <View
            style={{
              position: "absolute",
              bottom: 80,
              paddingHorizontal: 60,
              alignSelf: "center",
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
  );
};

export default AnonymousLogin;
