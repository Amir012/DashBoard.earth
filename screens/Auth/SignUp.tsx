import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ScrollView,
  KeyboardAvoidingView,
  View,
  Alert,
  Text,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { CioLogLevel, CustomerIO, CustomerioConfig, CustomerIOEnv, Region } from 'customerio-reactnative';
import Colors from "constants/Colors";
import Button from "components/Button";
import Input from "components/Input";
import { useApolloClient, useMutation } from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CREATE_MEMBERSHIP_MUTATION } from "../../modules/Actions";
import { TextInput } from "react-native-paper";
import { GET_ORGANIZATION } from "../../modules/Actions";
import { ACCESS_TOKEN } from "services/storage";
import RegularText from "components/RegularText";
import { EsTermsURI, termsURI } from "services/links";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { useRecoilValue, useSetRecoilState } from "recoil";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import LoadingButton from "components/LoadinButton";
import { styles } from "./styles";
import {
  isEmailValid,
  isPasswordValid,
  isPasswordsMatch,
  isNameValid,
} from "../Auth/helpers";
import {
  REGISTER,
  CREATE_USER_SETTINGS_AND_PROFILE,
  RegisterResponse,
  USER_ID,
  SEND_EMAIL_VERIFICATION,
} from "modules/Auth";
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "../../services/state";
import { BranchEvent } from "react-native-branch";

interface Props {
  navigation: any;
  route: any;
}

const SignUpScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [PVisible, setPVisible] = useState(true);
  const [CPVisible, setCPVisible] = useState(true);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const passwordConfirmRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const { Segment } = useSegment();
  const client = useApolloClient();
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const [passwordConfirmError, setPasswordConfirmError] = useState<
    string | undefined
  >(undefined);
  const lastNameRef = useRef<HTMLButtonElement>(null);
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const emailNameRef = useRef<HTMLButtonElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const [defaultLanguage, setDefaultLanguage] = useState();

  const notFilled =
    password.length === 0 ||
    email.length === 0 ||
    passwordConfirm.length === 0 ||
    firstName.length === 0 ||
    lastName.length === 0;

  const [register, { data: registerResponse, error: registerError }] =
    useMutation<RegisterResponse>(REGISTER);

  useEffect(() => {
    setItemForSignUp();
  }, []);

  const setItemForSignUp = async () => {
    await AsyncStorage.setItem("SignUp", "true");
  };

  const [createUserSettings, { data: settingsResponse }] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );

  const [sendEmail] = useMutation<unknown>(SEND_EMAIL_VERIFICATION);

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
    if (!isPasswordsMatch(password, passwordConfirm)) {
      setPasswordConfirmError("Passwords don't match");
      return;
    }
    setLoading(true);
    register({ variables: { email, password } })
      .catch((error) => {
        if (error?.message === "PASSWORD_INSECURE") {
          Alert.alert("Password is Insecure");
        }
      })
      .then((response: any) => {
        (async () => {
          if (response) {
            (async () => {
              await AsyncStorage.setItem("SignUp", "false");
            })();
            sendEmail({ variables: { email } });
          }
          if (ParamsList?.orgId) {
            createMembership({
              variables: {
                actorId: response?.data?.register?.apiToken?.userId,
                entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
              },
              refetchQueries: [GET_ORGANIZATION],
            }).then((res) => {
              if (
                res?.data?.createMembership?.membership?.entity?.displayName
              ) {
                analytics.getPeople().union("org_memberships",[
                    res?.data?.createMembership?.membership?.entity
                      ?.displayName,
                ]);
              }
            });
          }
        })();
      });
  }, [email, password, passwordConfirm]);

  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
  };

  useEffect(() => {
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (lastNameError) setLastNameError(undefined);
    if (passwordError) setPasswordError(undefined);
    if (passwordConfirmError) setPasswordConfirmError(undefined);
  }, [email, firstName, lastName, password, passwordConfirm]);

  useEffect(() => {
    if (registerResponse) {
      (async () => {
        let selectedLanguage: any = await AsyncStorage.getItem("Language");
        setDefaultLanguage(selectedLanguage);
        if (registerResponse) {
          const { userId, accessToken } = registerResponse?.register?.apiToken;
          Segment?.cio?.identify(userId, {
            first_name: firstName,
            last_name: lastName,
            email: email,
          });
          setUserID(userId);
          setUserEmail(email);
          await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
          await AsyncStorage.setItem("USER_ID", userId);
          await AsyncStorage.setItem("USER_EMAIL", email);

          client.writeQuery({
            query: USER_ID,
            data: { getCurrentUserId: userId },
          });
          const displayName = `${firstName} ${lastName
            .charAt(0)
            .toUpperCase()}`;
          await createUserSettings({
            variables: { userId, displayName, firstName, lastName },
          }).then(async (res: any) => {
            const localStoreLanguage = await AsyncStorage.getItem("Language");
            try{
            const env = new CustomerIOEnv()
            env.siteId = "e8cfabc7aa17cee5d32e"
            env.apiKey = "5d40d47bcddf573c336d"
            const data = new CustomerioConfig()
            data.logLevel = CioLogLevel.debug
            data.autoTrackDeviceAttributes = true              
            CustomerIO.initialize(env, data).then((response:any)=> {
              console.log(response);
            }).catch((error:any)=> {
              console.log(error, " errorIsHere");
            })

            }catch(error){
              console.log(JSON.stringify(error), " testingErrorItIS")
            }
            analytics.identify(userId);
            analytics.alias('Create Alias', userId);
            if (ParamsList?.trackId || ParamsList?.actionId) {
              analytics.track("branch - account creation");
              let params: any = {
                alias: "my custom alias for branch",
              }
              let event = new BranchEvent(BranchEvent.CompleteRegistration, params);
              event.logEvent();
  
            }
            analytics?.getPeople()?.set({
              $first_name: firstName,
              $last_name: lastName,
              'language code': localStoreLanguage,
              $email: email,
              $date: new Date().toDateString(),
            });
            // analytics.track("create alias", {
            //   distinct_id: userId,
            // });
            Segment?.cio?.track(userId, {
              name: "create alias",
              data: {
                "Distinct ID": userId,
              },
            });
            analytics.track("onboarding_account_created", {
              distinct_id: userId,
              language_code: localStoreLanguage ? localStoreLanguage : "",
              authentication_source: "Email",
            });
            Segment?.cio?.track(userId, {
              name: "onboarding_account_created",
              data: {
                language_code: localStoreLanguage ? localStoreLanguage : "",
                authentication_source: "Email",
              },
            });
            analytics?.getPeople()?.set({
              "language code": localStoreLanguage,
            });
            Segment?.cio?.identify(userId, {
              "language code": localStoreLanguage,
              email: email,
            });
            Segment?.cio?.track(userId, {
              name: "onboarding - create account",
              data: {
                email,
                "first name": firstName,
                "last name": lastName,
                "user Id": userId,
                date: new Date().toDateString(),
              },
            });
            if (localStoreLanguage) {
              Segment?.cio?.identify(userId, {
                "language code": localStoreLanguage,
                email: email,
              });
            }

            await AsyncStorage.setItem(
              "ID",
              res?.data?.createUserSetting?.userSetting?.id
            );
            navigation.navigate("WelcomeScreen", {
              Previous_Screen: "LAWin",
              userSettingId: res?.data?.createUserSetting?.userSetting?.id,
            });
          });
        }
      })();
    }
    setLoading(false);
  }, [registerResponse]);

  useEffect(() => {
    if (registerError?.message === "ACCOUNT_EXISTS" && registerResponse === undefined) {
      Alert.alert("Account with given email already exists");
      setLoading(false);
    }
  }, [registerError]);

  const handleGoBack = async () => {
    await AsyncStorage.setItem("SignUp", "false");
    if (route?.params?.alreadyAccount) {
      navigation.navigate("GetStarted");
    } else {
      navigation.goBack();
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.warmNeutralGround,
        paddingTop: 35,
      }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.LaSignupMain}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.LaSignupBackButton}
            onPress={handleGoBack}
          >
            <FontAwesome
              name="angle-left"
              size={32}
              color={Colors.primaryGround900}
            />
          </TouchableOpacity>
          <Text style={styles.LaSignupTitle}>{LanguageTranslation("SIGN_UP", language)}</Text>
          <Input
            errorContainer={{ marginLeft: 11 }}
            label={LanguageTranslation("EMAIL_ADDRESS", language)}
            right={<TextInput.Icon name={"email"} color={Colors.iconGray} />}
            error={emailError}
            inputStyle={styles.LaSignupInput}
            colorProp={Colors.primaryGround900}
            value={email}
            ref={emailNameRef}
            onChangeText={setEmail}
            autoFocus
            returnKeyType="next"
            onSubmitEditing={() => firstNameRef?.current?.focus()}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            errorContainer={{ marginLeft: 11 }}
            label={LanguageTranslation("FIRST_NAME", language)}
            error={firstNameError}
            colorProp={Colors.primaryGround900}
            value={firstName}
            ref={firstNameRef}
            inputStyle={styles.LaSignupInputOne}
            onChangeText={setFirstName}
            returnKeyType="next"
            onSubmitEditing={() => lastNameRef?.current?.focus()}
            textContentType="givenName"
          />
          <Input
            errorContainer={{ marginLeft: 11 }}
            label={LanguageTranslation("LAST_NAME", language)}
            error={lastNameError}
            colorProp={Colors.primaryGround900}
            ref={lastNameRef}
            inputStyle={styles.LaSignupInputOne}
            value={lastName}
            onChangeText={setLastName}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef?.current?.focus()}
            textContentType="familyName"
          />
          <Input
            errorContainer={{ marginLeft: 11 }}
            label={LanguageTranslation("PASSWORD", language)}
            inputStyle={styles.LaSignupInputOne}
            ref={passwordRef}
            colorProp={Colors.primaryGround900}
            right={
              <TextInput.Icon
                name={PVisible ? "eye" : "eye-off"}
                onPress={() => setPVisible(!PVisible)}
                color={Colors.iconGray}
              />
            }
            error={passwordError}
            value={password}
            onChangeText={setPassword}
            returnKeyType="next"
            onSubmitEditing={() => passwordConfirmRef?.current?.focus()}
            secureTextEntry={PVisible}
            textContentType="password"
          />
          <Input
            errorContainer={{ marginLeft: 11 }}
            ref={passwordConfirmRef}
            inputStyle={styles.LaSignupInputOne}
            colorProp={Colors.primaryGround900}
            right={
              <TextInput.Icon
                name={CPVisible ? "eye" : "eye-off"}
                color={Colors.iconGray}
                onPress={() => setCPVisible(!CPVisible)}
              />
            }
            error={passwordConfirmError}
            label={LanguageTranslation("RETYPE_PASSWORD", language)}
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            returnKeyType="next"
            onSubmitEditing={notFilled ? undefined : handleNext}
            secureTextEntry={CPVisible}
            textContentType="password"
          />
          <View style={{ marginTop: 40, width: "100%" }}>
            <Image
              style={{ width: "100%", height: 270 }}
              resizeMode={"cover"}
              source={require("../../assets/images/signUpBG.png")}
            />
            <View style={{ position: "absolute", alignSelf: "center", marginHorizontal:15 }}>
              <RegularText style={styles.LaSignupTermText}>
                {`${LanguageTranslation("email_password_terms", language)} `}
              </RegularText>
              <RegularText
                onPress={handleTermsPress}
                style={styles.LaSignupLinkText}
              >
                {LanguageTranslation("T&C", language)}
              </RegularText>
            </View>
          </View>
          {loading ? (
            <LoadingButton
              containerStyle={[
                styles.LaSignupButton,
                { width: "88%", bottom: 60, position: "absolute" },
              ]}
            />
          ) : (
            <Button
              style={[
                styles.LaSignupButton,
                { width: "88%", bottom: 60, position: "absolute" },
              ]}
              labelStyle={[styles.LaSignupButtonText, Typography.ButtonCopy]}
              type="primary"
              label={LanguageTranslation("SIGN_UP", language)}
              onPress={handleNext}
              disabled={notFilled}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SignUpScreen;
