import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import Colors from "constants/Colors";
import Button from "components/Button";
import global from "../../services/global";
import { useRecoilValue, useSetRecoilState } from "recoil";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import { styles } from "./styles";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import {  
  isEmailValid,
  isPasswordValid,
  isNameValid,
  isPasswordsMatch,
} from "../Auth/helpers";
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  NonCompostFlow,
  compostTrackData,
} from "../../services/state";
import BetaInput from "components/BetaInput";
import { useLazyQuery, useMutation } from "@apollo/client";
import { GET_USER_JOINED_AND_COMPOST_TRACK } from "modules/Program";
import {
  CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST,
  REGISTER,
  RegisterResponse,
} from "modules/Auth";
import { storageService } from "services/storage";
import LoadingButton from "components/LoadinButton";
import { analytics, analyticsService } from "services/analytics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUserSettings } from "context/UserProvider";
import * as LinkingExpo from "expo-linking";
import { useLinkTo } from "@react-navigation/native";
import extractPathFromURL from "@react-navigation/native/src/extractPathFromURL";
import { AppsFlyer } from "constants/AppsFlyer";

interface Props {
  navigation: any;
  route: any;
}

const SignUpBeta: React.FC<Props> = ({ navigation, route }) => {
  const [visible, setVisible] = useState(true);
  const [CPVisible, setCPVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const ConfirmpasswordRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const [passwordConfirmError, setPasswordConfirmError] = useState<
    string | undefined
  >(undefined);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const nonCompostFlow = useRecoilValue(NonCompostFlow);
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const lastNameRef = useRef<HTMLButtonElement>(null);
  const emailNameRef = useRef<HTMLButtonElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const [loading, setLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const ParamsList: any = useRecoilValue(BranchParamsList);


  const [register, { data: registerResponse, error: registerError }] =
    useMutation<RegisterResponse>(REGISTER);

  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST
  );
  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );

  const { syncTimezone } = useUserSettings();
  const linkTo = useLinkTo();

  useEffect(() => {
    const notFilled =
      password?.length === 0 ||
      email?.length === 0 ||
      firstName?.length === 0 ||
      confirmPassword?.length === 0 ||
      lastName?.length === 0;
    setDisable(notFilled);
  }, [password, email, firstName, lastName, confirmPassword]);

  const handleNext = useCallback(() => {
    if (!isNameValid(firstName)) {
      setFirstNameError("Name is too long");
      return;
    }
    if (!isNameValid(lastName)) {
      setLastNameError("Name is too long");
      return;
    }
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation("email_incorrect_format", language)}`
      );
      return;
    }
    if (!isPasswordValid(password)) {
      setPasswordError("Password is to short");
      return;
    }
    if (!isPasswordsMatch(password, confirmPassword)) {
      setPasswordConfirmError("Passwords don't match");
      return;
    }
    setLoading(true);
    register({ variables: { email, password } })
      .catch((error) => {
        if (error?.message === "PASSWORD_INSECURE") {
          Alert.alert("Password is Insecure");
          setLoading(false);
        }
      })
      .then((response: any) => {
        (async () => {
          if (response) {
            let userId = response?.data?.register?.apiToken?.userId;
            const localStoreLanguage = await AsyncStorage.getItem("Language");
            analytics.identify(userId);
            analytics.alias("create_alias", userId);
            analyticsService.setCioUserProfile(userId, {
              language_code: localStoreLanguage ?? "",
              first_name: firstName,
              last_name: lastName,
              email: email,
            });

            analyticsService.setMixpanelUserId(userId, {});
            analyticsService.setMixpanelUserProfile({
              first_name: firstName,
              last_name: lastName,
              language_code: localStoreLanguage,
              $email: email,
              date: new Date().toDateString(),
            });

            analyticsService.track({
              event: "onboarding_account_created",
              eventProperties: {
                authentication_source: "email",
              },
              userId,
            });

            const eventValues = {
              authentication_source: "email",
            }

            AppsFlyer("af_onboarding_account_created",eventValues )

            setUserEmail(email);
          }
        })();
      });
  }, [email, password, confirmPassword]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (passwordError) setPasswordError(undefined);
    if (passwordConfirmError) setPasswordConfirmError(undefined);
  }, [email, firstName, password, confirmPassword]);

  useEffect(() => {
    console.log("response1", registerResponse);
    if (registerResponse) {
      (async () => {
        let climate_interset: any = await storageService.getClimateInterest();
        climate_interset = JSON.parse(climate_interset);
        if (registerResponse) {
          const { userId, accessToken } = registerResponse?.register?.apiToken;
          setLoading(true);
          setUserID(userId);
          await storageService.setAccessToken(accessToken);
          await storageService.setUserId(userId);
          await AsyncStorage.setItem("USER_EMAIL", email);

          syncTimezone();
          const displayName = `${firstName} ${lastName
            .charAt(0)
            .toUpperCase()}`;
          await createUserSettings({
            variables: {
              userId,
              displayName,
              firstName,
              lastName,
            },
          });
          await storageService.setCompostMVP("true");
          getCompostTrackFun(userId);
        }
      })();
    }
  }, [registerResponse]);

  useEffect(() => {
    global.onBoardingNotification = true;
    global.onBoardingFlow = true;
  }, []);

  useEffect(() => {
    if (
      registerError?.message === "ACCOUNT_EXISTS" &&
      registerResponse === undefined
    ) {
      Alert.alert("Account with given email already exists");
      setLoading(false);
    }
  }, [registerError]);
  const getCompostTrackFun = (userId: any) => {
    getCompostAndJoinedTrack({
      variables: {
        userId: userId,
        datatag: ["compost-mvp"],
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (compostTrack?.tracks?.nodes?.length > 0) {
        setCompostTrackData(compostTrack);
        const idExist = compostTrack?.userTracks?.nodes.find(
          (item: any) => compostTrack?.tracks?.nodes[0]?.id === item?.trackId
        );
        await storageService.setCompostMVP("true");
        if (!idExist) {
          if (
            ParamsList?.link &&
            ParamsList?.link?.indexOf("dashboard-earth://") > -1
          ) {
            const path = extractPathFromURL(
              [LinkingExpo.createURL("/")],
              ParamsList?.link
            );
            if (path) {
              if(path==="compost_mvp"){
                navigation.replace("TrackingRoot", {
                  screen: "Track",
                });
              }
              else{
              const pathWithSlash = path.startsWith("/") ? path : "/" + path;
              linkTo(pathWithSlash);
              }
            } else {
              navigation.replace("TrackingRoot", {
                screen: "Track",
              });
            }
          } else {
            navigation.replace("TrackingRoot", {
              screen: "Track",
            });
          }
        } else {
          navigation.replace("TrackingRoot", {
            screen: "Track",
          });
        }
      }
    })();
  }, [compostTrack]);

  return (
    <View style={styles.mainContainer}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.LaSignupMain}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ marginVertical: "10%", flexDirection: "row" }}>
            <View style={{ paddingHorizontal: 10 }}>
              <TouchableOpacity
                style={styles.back_button_touch}
                onPress={() => navigation.goBack()}
              >
                <BackIcon />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.LaSignupTitle}>
            {LanguageTranslation("SIGN_UP_EMAIL", language)}
          </Text>
          <View style={{ paddingVertical: 10 }}></View>

          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            placeholder={LanguageTranslation("SIGN_UP_ENTER_EMAIL", language)}
            error={emailError}
            inputStyle={styles.InputField}
            outlineProp={Colors.primaryGround900}
            colorProp={Colors.primaryGround900}
            value={email}
            ref={emailNameRef}
            onChangeText={setEmail}
            returnKeyType="next"
            onSubmitEditing={() => firstNameRef?.current?.focus()}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            placeholder={LanguageTranslation("SIGN_UP_NAME", language)}
            error={firstNameError}
            ref={firstNameRef}
            outlineProp={Colors.primaryGround900}
            colorProp={Colors.primaryGround900}
            value={firstName}
            inputStyle={styles.InputField}
            onChangeText={setFirstName}
            returnKeyType="next"
            onSubmitEditing={() => lastNameRef?.current?.focus()}
            textContentType="givenName"
          />
          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            placeholder={LanguageTranslation("SIGN_UP_NAME_LAST", language)}
            error={lastNameError}
            ref={lastNameRef}
            outlineProp={Colors.primaryGround900}
            colorProp={Colors.primaryGround900}
            value={lastName}
            inputStyle={styles.InputField}
            onChangeText={setLastName}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef?.current?.focus()}
            textContentType="givenName"
          />
          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            inputStyle={styles.InputField}
            ref={passwordRef}
            placeholder={LanguageTranslation("LOGIN_ENTER_PASSWORD", language)}
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
            }}
            returnKeyType="next"
            onSubmitEditing={() => ConfirmpasswordRef?.current?.focus()}
            secureTextEntry={visible}
            textContentType="password"
            passwordIcon={true}
            passwordIconfunction={() => setVisible(!visible)}
          />
          {passwordError && (
            <Text style={{ color: "red", paddingHorizontal: 25 }}>
              {passwordError}
            </Text>
          )}
          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            inputStyle={styles.InputField}
            placeholder={
              LanguageTranslation("CONFIRM_PASSWORD", language) ||
              "Confirm Password"
            }
            ref={ConfirmpasswordRef}
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
            }}
            returnKeyType="next"
            onSubmitEditing={handleNext}
            secureTextEntry={CPVisible}
            textContentType="password"
            passwordIcon={true}
            passwordIconfunction={() => setCPVisible(!CPVisible)}
          />
          {passwordConfirmError && (
            <Text style={{ color: "red", paddingHorizontal: 25 }}>
              {LanguageTranslation("RETYPE_PASSWORD", language)}
            </Text>
          )}
          <View style={styles.viewStyle}></View>
          {loading ? (
            <LoadingButton containerStyle={styles.LaSignupButton} />
          ) : (
            <Button
              style={styles.LaSignupButton}
              labelStyle={[styles.LaSignupButtonText, Typography.ButtonCopy]}
              type="primary"
              label={
                LanguageTranslation("SIGN_UP_WITH_EMAIL_CTA", language) ||
                "Sign Up"
              }
              onPress={handleNext}
              disabled={disable}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};
export default SignUpBeta;
