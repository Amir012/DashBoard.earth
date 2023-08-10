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
import Colors from "constants/Colors";
import Button from "components/Button";
import Input from "components/Input";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CREATE_MEMBERSHIP_MUTATION,
  CREATE_USER_LOCATION,
} from "../../modules/Actions";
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
  Create_User_Characteristic,
} from "modules/Auth";
import {
  BranchParamsList,
  LanguageData,
  LocationTypeData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserSavedLocationWithBound,
  partnerTrackAvaiable,
} from "../../services/state";
import { BranchEvent } from "react-native-branch";
import { actionItemAnalytics } from "./component/AnalyticsFunction";
import { AVAILABLE_PATH, GET_USER_LOCATION } from "modules/Program";
import { callBranchWithoutVariable } from "./component/BranchEvent";
import HeaderLanguage from "components/HeaderLanguage";
import SelectLanguageModal from "components/SelectLanguageModal";
import LogRocket from "@logrocket/react-native";
import { AppsFlyer } from "constants/AppsFlyer";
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
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const locationTypeData = useRecoilValue(LocationTypeData);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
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
  const SetUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );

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
  const [charactertistic] = useMutation<RegisterResponse>(
    Create_User_Characteristic
  );
  const [availablePath, { data: availAblePartnerTrack }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

  useEffect(() => {
    setItemForSignUp();
  }, []);

  const setItemForSignUp = async () => {
    await AsyncStorage.setItem("SignUp", "true");
  };

  const [
    createUserSettings,
    { data: createUserSettingResponse, error: createUserSettingError },
  ] = useMutation<unknown>(CREATE_USER_SETTINGS_AND_PROFILE);

  const [languageSelection, setLanguageSelection] = useState(false);
  const handleLanguage = () => {
    setLanguageSelection(true);
  };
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
          setLoading(false);
        }
      })
      .then((response: any) => {
        (async () => {
          if (response) {
            setUserEmail(email);
            (async () => {
              await AsyncStorage.setItem("SignUp", "false");
            })();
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
                analytics
                  .getPeople()
                  .union("org_memberships", [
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
        let climate_interset: any = await AsyncStorage.getItem(
          "climiate_interset"
        );
        climate_interset = JSON.parse(climate_interset);
        setDefaultLanguage(selectedLanguage);
        if (registerResponse) {
          const { userId, accessToken } = registerResponse?.register?.apiToken;
          setLoading(true);
          charactertistic({
            variables: { userId, climateInterest: climate_interset },
          });
          Segment?.cio?.identify(userId, {
            first_name: firstName,
            last_name: lastName,
            email: email,
          });
          setUserID(userId);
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
          let location = await AsyncStorage.getItem("LOCATION");
          location = JSON.parse(location);
          let typeId = locationTypeData?.find(
            (locationType: any) => locationType?.name === "home"
          );
          await createUserSettings({
            variables: {
              userId,
              displayName,
              firstName,
              lastName,
              location: {
                type: "Point",
                coordinates: [location?.lat, location?.lng],
              },
            },
          }).then(async (res: any) => {
            const localStoreLanguage = await AsyncStorage.getItem("Language");
            analytics.identify(userId);
            analytics.alias("create_alias", userId);
            if (
              ParamsList?.orgHomePage ||
              ParamsList?.trackId ||
              ParamsList?.actionId
            ) {
              actionItemAnalytics(ParamsList, userId, email, Segment);
            }
            if (
              ParamsList?.orgHomePage ||
              ParamsList?.trackId ||
              ParamsList?.actionId
            ) {
              analytics.track("branch - account creation");
              let params: any = {
                alias: "my custom alias for branch",
              };
              let event = new BranchEvent(
                BranchEvent.CompleteRegistration,
                params
              );
              event.logEvent();
            }
            analytics?.getPeople()?.set({
              first_name: firstName,
              last_name: lastName,
              language_code: localStoreLanguage,
              $email: email,
              date: new Date().toDateString(),
            });
            analytics.track("onboarding_account_created", {
              distinct_id: userId,
              email: email,
              language_code: localStoreLanguage ? localStoreLanguage : "",
              authentication_source: "Email",
            });
            Segment?.cio?.track(userId, {
              name: "onboarding_account_created",
              data: {
                email: email,
                language_code: localStoreLanguage ? localStoreLanguage : "",
                authentication_source: "Email",
              },
            });
            const eventName = "af_complete_registration";
            const eventValues = { af_registration_method: "Email" };
            if (typeId) {
              await createUserLocation({
                variables: {
                  location: {
                    type: "Point",
                    coordinates: [location?.lat, location?.lng],
                  },
                  userId: userId,
                  name: typeId?.name,
                  typeId: typeId?.id,
                },
              });
            }
            AppsFlyer(eventName, eventValues);
            callBranchWithoutVariable("onboarding_account_created");
            if (localStoreLanguage) {
              Segment?.cio?.identify(userId, {
                language_code: localStoreLanguage,
                email: email,
              });
            }
            await AsyncStorage.setItem(
              "ID",
              res?.data?.createUserSetting?.userSetting?.id
            );
            await getUserLocation({ variables: { userId } });
          });
        }
      })();
    }
  }, [registerResponse, createUserSettingError]);

  useEffect(() => {
    if (locationData && !locationLoading) {
      SetUserSavedLocationWithBound(locationData);
      availablePath({
        variables: {
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    if (availAblePartnerTrack) {
      if (availAblePartnerTrack?.tracks?.totalCount > 0) {
        setPartnerTrackAvaiable(true);
      } else {
        setPartnerTrackAvaiable(false);
      }
      setLoading(false);
      LogRocket.identify(registerResponse?.register?.apiToken?.userId, {
        name: firstName,
        email: email,
      });
      navigation.reset({
        index: 0,
        routes: [{ name: "Root" }],
      });
    }
  }, [availAblePartnerTrack]);

  useEffect(() => {
    if (
      registerError?.message === "ACCOUNT_EXISTS" &&
      registerResponse === undefined
    ) {
      Alert.alert("Account with given email already exists");
      setLoading(false);
    }
  }, [registerError]);

  const handleGoBack = async () => {
    await AsyncStorage.setItem("SignUp", "false");
    if (route?.params?.alreadyAccount) {
      navigation.reset({
        index: 0,
        routes: [{ name: "SignUpSocialScreen" }],
      });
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
          <View style={{ marginHorizontal: 26, marginTop: -20 }}>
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
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/DBE_Logo.png")}
              style={styles.Main_Logo}
            />
          </View>
          <Text style={styles.LaSignupTitle}>
            {LanguageTranslation("SIGN_UP", language)}
          </Text>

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
            <View
              style={{
                position: "absolute",
                alignSelf: "center",
                marginHorizontal: 15,
              }}
            >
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
