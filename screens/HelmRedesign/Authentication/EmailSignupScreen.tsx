import { Alert, SafeAreaView } from "react-native";
import EmailSignup from "./components/EmailSignup";
import { useLinkTo, useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  NonCompostFlow,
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
  const { navigate, replace, goBack } = useNavigation<any>();
  const [visible, setVisible] = useState(true);
  const [CPVisible, setCPVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailError, setEmailError] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<boolean>(false);
  const [passwordConfirmError, setPasswordConfirmError] =
    useState<boolean>(true);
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

  const handleNext = async (
    inputEmail: string,
    inputPassword: string,
    inputFirstName: string,
    inputLastName: string,
    inputConfirmPassword: string
  ) => {
    if (!isNameValid(inputFirstName)) {
      setFirstNameError("Name is too long");
      return;
    }
    if (!isNameValid(inputLastName)) {
      setLastNameError("Name is too long");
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
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (passwordError) setPasswordError(undefined);
    if (passwordConfirmError) setPasswordConfirmError(undefined);
  }, [email, firstName, password, confirmPassword]);

  useEffect(() => {
    if (registerResponse) {
      (async () => {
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
              if (path === "compost_mvp") {
                replace("TrackingRoot", {
                  screen: "Track",
                });
              } else {
                const pathWithSlash = path.startsWith("/") ? path : "/" + path;
                linkTo(pathWithSlash);
              }
            } else {
              replace("BottomNavigation");
            }
          } else {
            replace("BottomNavigation");
          }
        } else {
          replace("BottomNavigation");
        }
      }
    })();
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
        emailError={emailError}
        passwordError={passwordError}
        passwordConfirmError={passwordConfirmError}
      />
      {loading && <ActivityLoader />}
    </SafeAreaView>
  );
};

export default EmailAuthenticationScreen;
