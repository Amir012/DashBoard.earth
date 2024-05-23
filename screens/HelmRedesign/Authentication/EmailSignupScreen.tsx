import { Alert, SafeAreaView } from "react-native";
import EmailSignup from "./components/EmailSignup";
import { useLinkTo, useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  compostTrackData,
} from "services/state";
import { useLazyQuery, useMutation } from "@apollo/client";
import { storageService } from "services/storage";
import * as LinkingExpo from "expo-linking";
import {
  CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST,
  REGISTER,
  RegisterResponse,
} from "modules/Auth";
import { GET_USER_JOINED_AND_COMPOST_TRACK } from "modules/Program";
import { useUserSettings } from "context/UserProvider";
import {
  isEmailValid,
  isNameValid,
  isPasswordValid,
  isPasswordsMatch,
} from "screens/Auth/helpers";
import { LanguageTranslation } from "utils/LanguageData";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { analytics, analyticsService } from "services/analytics";
import { AppsFlyer } from "constants/AppsFlyer";
import extractPathFromURL from "@react-navigation/native/src/extractPathFromURL";
import ActivityLoader from "components/ActivityLoader";

const EmailAuthenticationScreen = () => {
  const { replace, goBack, reset } = useNavigation<any>();
  const language = useRecoilValue(LanguageData);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const [loading, setLoading] = useState(false);
  const [firstNameError, setFirstNameError] = useState<boolean>(false);
  const [lastNameError, setLastNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<boolean>(false);
  const [passwordConfirmError, setPasswordConfirmError] =
    useState<boolean>(true);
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

  const handleNext = async (
    inputEmail: string,
    inputPassword: string,
    inputFirstName: string,
    inputLastName: string,
    inputConfirmPassword: string
  ) => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    if (!isNameValid(inputFirstName)) {
      setFirstNameError(true);
      return;
    }
    if (!isNameValid(inputLastName)) {
      setLastNameError(true);
      return;
    }
    if (!isEmailValid(inputEmail)) {
      setEmailError(true);
      return;
    }
    if (!isPasswordValid(inputPassword)) {
      setPasswordError(true);
      return;
    }
    if (!isPasswordsMatch(inputPassword, inputConfirmPassword)) {
      setPasswordConfirmError(true);
      return;
    }
    setLoading(true);

    setFirstName(inputFirstName);
    setLastName(inputLastName);
    setEmail(inputEmail);
    setPassword(inputPassword);
    setConfirmPassword(inputConfirmPassword);

    try {
      const response = await register({
        variables: { email: inputEmail, password: inputPassword },
      });
      if (response) {
        let userId = response?.data?.register?.apiToken?.userId;
        if (userId) {
          const localStoreLanguage = await AsyncStorage.getItem("Language");
          analytics.identify(userId);
          analytics.alias("create_alias", userId);
          analyticsService.setCioUserProfile(userId, {
            language_code: localStoreLanguage ?? "",
            first_name: inputFirstName,
            last_name: inputLastName,
            email: inputEmail,
          });

          analyticsService.setMixpanelUserId(userId);
          analyticsService.setMixpanelUserProfile({
            first_name: inputFirstName,
            last_name: inputLastName,
            language_code: localStoreLanguage,
            $email: inputEmail,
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
          };

          AppsFlyer("af_onboarding_account_created", eventValues);

          setUserEmail(inputEmail);
        }
      }
    } catch (error: any) {
      if (error?.message === "PASSWORD_INSECURE") {
        Alert.alert("Password is Insecure");
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (emailError) setEmailError(false);
    if (firstNameError) setFirstNameError(false);
    if (passwordError) setPasswordError(false);
    if (passwordConfirmError) setPasswordConfirmError(false);
  }, [email, firstName, password, confirmPassword]);

  const handleRegisterResponse = async (registerResponse: any) => {
    if (registerResponse) {
      const { userId, accessToken } = registerResponse?.register?.apiToken;
      setLoading(true);
      setUserID(userId);
      await storageService.setAccessToken(accessToken);
      await storageService.setUserId(userId);
      await AsyncStorage.setItem("USER_EMAIL", email);

      syncTimezone();
      const displayName = `${firstName} ${lastName.charAt(0).toUpperCase()}`;
      console.log(userId, displayName, firstName, lastName);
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
  };

  useEffect(() => {
    if (registerResponse) {
      handleRegisterResponse(registerResponse);
    }
  }, [registerResponse]);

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

  const handleCompostTrack = async (compostTrack: any) => {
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
            if (path === "compost_mvp") {
              replace("TrackingRoot", {
                screen: "Track",
              });
            } else {
              const pathWithSlash = path.startsWith("/") ? path : "/" + path;
              linkTo(pathWithSlash);
              reset({
                index: 0,
                routes: [{ name: "BottomNavigation" }],
              });
            }
          } else {
            reset({
              index: 0,
              routes: [{ name: "BottomNavigation" }],
            });
          }
        } else {
          reset({
            index: 0,
            routes: [{ name: "BottomNavigation" }],
          });
        }
      } else {
        reset({
          index: 0,
          routes: [{ name: "BottomNavigation" }],
        });
      }
    }
  };

  useEffect(() => {
    handleCompostTrack(compostTrack);
  }, [compostTrack]);

  const onBackPress = () => {
    goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <EmailSignup
        titleText={LanguageTranslation("SIGN_UP_EMAIL", language)}
        emailInputPlaceholder={
          LanguageTranslation("SIGN_UP_ENTER_EMAIL", language) || "Email"
        }
        firstNameInputPlaceholder={
          LanguageTranslation("SIGN_UP_NAME", language) || "First Name"
        }
        lastNameInputPlaceholder={
          LanguageTranslation("SIGN_UP_NAME_LAST", language) || "Last Name"
        }
        passwordInputPlaceholder={
          LanguageTranslation("SIGN_UP_PASSWORD", language) || "Password"
        }
        confirmPasswordInputPlaceholder={
          LanguageTranslation("CONFIRM_PASSWORD", language) ||
          "Confirm Password"
        }
        signupButtonText="Sign Up"
        onSingUpPress={handleNext}
        onBackPress={onBackPress}
        firstNameError={firstNameError}
        lastNameError={lastNameError}
        emailError={emailError}
        passwordError={passwordError}
        passwordConfirmError={passwordConfirmError}
      />
      {loading && <ActivityLoader />}
    </SafeAreaView>
  );
};

export default EmailAuthenticationScreen;
