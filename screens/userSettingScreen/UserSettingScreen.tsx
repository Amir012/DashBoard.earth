import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Linking,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { styles } from "./styles";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import * as Updates from "expo-updates";
import { termsURI, EsTermsURI } from "services/links";
import { IS_LOGGED_IN } from "modules/Auth";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserSavedLocationWithBound,
  afterAuthDataState,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import SettingButton from "./components/SettingButton";
import { ACCESS_TOKEN } from "services/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import Button from "components/Button";
import RegularText from "components/RegularText";
import { useApolloClient } from "@apollo/client";
import CustomLanguageButton from "./components/CustomLanguageButton";
import CustomNotificationPreferenceButton from "./components/CustomNotificationPreferenceButton";
import { CustomerIO } from "customerio-reactnative";
import * as Notifications from "expo-notifications";
import LogoutModal from "components/LogoutModal";

interface Props {
  navigation: any;
}

const UserSettingScreen: React.FC<Props> = ({ navigation }) => {
  const resetList = useResetRecoilState(LoggedInUserId);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const setAuthData = useSetRecoilState(afterAuthDataState);
  const { Segment } = useSegment();
  const client = useApolloClient();
  const [handlePopUp, setHandlePopUp] = useState(false);
  const BranchParams = useResetRecoilState(BranchParamsList);
  const Bounds = useResetRecoilState(UserSavedLocationWithBound);
  const languages = useRecoilValue(LanguageData);
  const [language, setLanguage] = useState("");
  const [meTabModal, setmeTabModal] = useState(false);
  useEffect(() => {
    (async () => {
      const localStoreLanguage = await AsyncStorage.getItem("Language");
      if (localStoreLanguage) {
        setLanguage(localStoreLanguage);
      } else {
        const { locale } = await Localization.getLocalizationAsync();
        const spanish = locale.substring(0, 2);
        if (spanish === "es") {
          await AsyncStorage.setItem("Language", "es-mx");
          setLanguage("es-mx");
        } else {
          await AsyncStorage.setItem("Language", "en-us");
          setLanguage("en-us");
        }
      }
    })();
  }, []);

  const handleEnglish = () => {
    (async () => {
      await AsyncStorage.setItem("Language", "en-us");
      analytics.track("language_selected_settings", {
        language_code: "en-us",
      });
      analytics.getPeople()?.set({
        language_code: "en-us",
      });
      Segment?.cio?.identify(loggedInUserId, {
        language_code: "en-us",
        email: loggedInUserEmail,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "language_selected_settings",
        data: {
          language_code: "en-us",
        },
      });
      setLanguage("en-us");
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    })();
  };
  const handleSpenish = () => {
    (async () => {
      await AsyncStorage.setItem("Language", "es-mx");
      analytics.track("language_selected_settings", {
        language_code: "es-mx",
      });
      analytics.getPeople().set({
        language_code: "es-mx",
      });
      Segment?.cio?.identify(loggedInUserId, {
        language_code: "es-mx",
        email: loggedInUserEmail,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "language_selected_settings",
        data: {
          language_code: "es-mx",
        },
      });
      setLanguage("es-mx");
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    })();
  };

  const handleBackNavigation = () => {
    navigation.goBack();
  };
  const handleTermsLinkPress = () => {
    navigation.navigate("WebView", {
      uri: language == "es-mx" ? EsTermsURI : termsURI,
    });
  };
  const handleClimateNaviigation=()=>{
    navigation.navigate('UserInterests', { data: 'meTab' });
  }
  const handleNeigbhorhoodNavigation=()=>{
    navigation.navigate("NeighborhoodScreen")
  }
  const handleResetPasswordNavigation = () => {
    navigation.navigate("ResetPasswordScreen");
  };
  const handleDeleteAccountNavigation = () => {
    navigation.navigate("AccountDeletionScreen");
  };
  const handleFormDownload = () => {
    navigation.navigate("FormDownload");
  };
  const handleNotNow = () => {
    setHandlePopUp(false);
  };
  const handleGoToSetting = () => {
    Linking.openSettings();
    setHandlePopUp(false);
  };
  const handleUserDetail = () => {
    navigation.navigate("UserAccountDetails");
  };

  const Close = () => {
    setmeTabModal(false);
    // setmeTabScreen(false);
  };
  return (
    <View style={styles.settingMain}>
      <ScrollView
        style={styles.userSettingScroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <CustomBackButton
          containerStyle={styles.backButton}
          disable
          onPress={handleBackNavigation}
        />
        <Text style={styles.userSettingTitle}>
          {LanguageTranslation("SETTINGS_CAP", languages)}
        </Text>
        <ImageBackground
          style={styles.userSettingBackImg}
          source={require("../../assets/images/YouBackground.png")}
        >
          <View style={{ marginTop: 40 }}>
             <CustomLanguageButton
            language={language}
            onPressEnglish={() => handleEnglish()}
            onPressSpanish={() => handleSpenish()}
          />
          </View>
          <CustomNotificationPreferenceButton
            handlePopUp={handlePopUp}
            onPressHandelNotNow={handleNotNow}
            onPressHandlePopup={() => setHandlePopUp(true)}
            onPressHandleGoToSetting={handleGoToSetting}
          />
          <SettingButton
              title={LanguageTranslation("ACCOUNT_DETAILS", languages)}
              onPress={handleUserDetail}
              description={LanguageTranslation(
                "ACCOUNT_DETAILS_SUBTITLE",
                languages
              )}
            />
            <SettingButton
            onPress={handleClimateNaviigation}
            title={LanguageTranslation("EDIT_CLIMATE_INTERESTS", languages)}
            description={LanguageTranslation(
              "EDIT_CLIMATE_INTERESTS_SUBTITLE",
              languages
            )}
          />
          <SettingButton
            onPress={handleNeigbhorhoodNavigation}
            title={LanguageTranslation("EDIT_NEIGHBORHOOD", languages)||"Edit"}
            description={LanguageTranslation("EDIT_NEIGHBORHOOD_SUBTITLE", languages)}
          />
          {/* <SettingButton
            onPress={handleDeleteAccountNavigation}
            title={LanguageTranslation("DELETE_ACCOUNT", languages)}
            description={LanguageTranslation("DELETE_ACCOUNT_TEXT", languages)}
          /> */}
          <SettingButton
            onPress={handleResetPasswordNavigation}
            title={LanguageTranslation("RESET_PASSWORD", languages)}
            description={LanguageTranslation(
              "RESET_YOUR_PASSWORD_TEXT",
              languages
            )}
          />
          <SettingButton
            onPress={handleFormDownload}
            title={LanguageTranslation("FORMS_DOWNLOAD_CAP", languages)}
            description={LanguageTranslation("FORM_DOWNLOAD_TEXT", languages)}
          />
          {/* <TouchableOpacity
            onPress={handleTermsLinkPress}
            style={styles.settingTermsContainer}
          >
            <RegularText style={styles.settingTermsLinkText}>
              {LanguageTranslation(
                "TERMS_CONDITIONS_PRIVACY_POLICY",
                languages
              )}
            </RegularText>
          </TouchableOpacity> */}
          <Button
            style={styles.settingLogoutBtn}
            label={LanguageTranslation("LOGOUT", languages)}
            // onPress={handleLogout}
            onPress={()=>setmeTabModal(true)}
          />
          <TouchableOpacity style={styles.deleteOpacity} onPress={()=>{handleDeleteAccountNavigation()}}>
            <Text style={styles.deleteText}>
              {LanguageTranslation("DELETE_ACCOUNT", languages)}
            </Text>
          </TouchableOpacity>
        </ImageBackground>
        <LogoutModal
        navigation={navigation}
        hide={() => Close()}
        isVisible={meTabModal}
        // meTabClick={meTabScreen}
      />
      </ScrollView>
    </View>
  );
};
export default UserSettingScreen;
