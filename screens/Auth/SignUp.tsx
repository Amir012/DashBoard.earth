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
  TextInput as NativeTextInput,
} from "react-native";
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
import { storageService } from "services/storage";
import { analytics, analyticsService } from "services/analytics";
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
import LogRocket from "@logrocket/react-native";
import { AppsFlyer } from "constants/AppsFlyer";
import { Ionicons } from "@expo/vector-icons";
import { useUserSettings } from "context/UserProvider";
import { callBranchWithoutVariable } from "utils/Branch";

import { RootStackParamList } from "navigation/types";
import { StackScreenProps } from "@react-navigation/stack";

type Props = StackScreenProps<RootStackParamList, "SignUp">;

const SignUpScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [PVisible, setPVisible] = useState(true);
  const [CPVisible, setCPVisible] = useState(true);
  const passwordRef = useRef<NativeTextInput>(null);
  const passwordConfirmRef = useRef<NativeTextInput>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const locationTypeData = useRecoilValue<Record<string, any> | null>(
    LocationTypeData
  );
  const { Segment } = useSegment();
  const client = useApolloClient();
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const [passwordConfirmError, setPasswordConfirmError] = useState<
    string | undefined
  >(undefined);
  const lastNameRef = useRef<NativeTextInput>(null);
  const firstNameRef = useRef<NativeTextInput>(null);
  const emailNameRef = useRef<NativeTextInput>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const { data } = route?.params?.data;
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const SetUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);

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
  const { syncTimezone } = useUserSettings();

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

  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );

  useEffect(() => {
    const notFilled =
      password?.length === 0 ||
      email?.length === 0 ||
      passwordConfirm?.length === 0 ||
      firstName?.length === 0 ||
      lastName?.length === 0;
    setDisable(notFilled);
  }, [password, email, passwordConfirm, firstName, lastName]);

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
        let climate_interset: any = await storageService.getClimateInterest();
        climate_interset = JSON.parse(climate_interset);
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
          await storageService.setAccessToken(accessToken);
          await storageService.setUserId(userId);
          syncTimezone();
          await AsyncStorage.setItem("USER_EMAIL", email);
          client.writeQuery({
            query: USER_ID,
            data: { getCurrentUserId: userId },
          });
          const displayName = `${firstName} ${lastName
            .charAt(0)
            .toUpperCase()}`;
          let location = data?.location;

          let typeId = locationTypeData?.find(
            (locationType: any) => locationType?.name === "home"
          );
          let neighborhood = data?.neighbourhood_name;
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
              neighborhood,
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
            analyticsService.setMixpanelUserId(userId);
            analyticsService.setMixpanelUserProfile({
              first_name: firstName,
              last_name: lastName,
              language_code: localStoreLanguage,
              $email: email,
              date: new Date().toDateString(),
            });
            analyticsService.setCioUserProfile(userId, {
              language_code: localStoreLanguage ?? "",
              first_name: firstName,
              last_name: lastName,
              email: email,
            });
            analyticsService.track({
              event: "onboarding_account_created",
              eventProperties: {
                authentication_source: "Email",
              },
              userId,
            });

            const eventValues = { authentication_source: "Email" };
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
            AppsFlyer("af_onboarding_account_created", eventValues);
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
  }, [registerResponse]);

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
      if (registerResponse?.register?.apiToken?.userId) {
        LogRocket.identify(registerResponse.register.apiToken.userId, {
          name: firstName,
          email: email,
        });
      }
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
        routes: [{ name: "Loading" }],
      });
    } else {
      navigation.goBack();
    }
  };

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
          <View style={styles.header}>
            <View style={styles.back_button}>
              <TouchableOpacity style={styles.back_icon} onPress={handleGoBack}>
                <Ionicons
                  name="chevron-back-sharp"
                  size={20}
                  color={Colors.black}
                />
              </TouchableOpacity>
            </View>
            <View>
              <Image
                style={styles.progressbar}
                resizeMode="contain"
                source={require("../../assets/images/Progress_bar_3.png")}
              />
            </View>
          </View>
          <View style={{ marginHorizontal: 26 }}></View>
          <Text style={styles.LaSignupTitle}>
            {LanguageTranslation("SIGN_UP", language)}
          </Text>
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/images/Biodiversity.png")}
              style={styles.Main_Logo}
            />
          </View>
          <Input
            errorContainer={{ marginLeft: 11 }}
            label={LanguageTranslation("EMAIL_ADDRESS", language)}
            right={<TextInput.Icon icon={"email"} color={Colors.iconGray} />}
            error={emailError}
            inputStyle={styles.LaSignupInput}
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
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
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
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
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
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
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
            right={
              <TextInput.Icon
                icon={PVisible ? "eye" : "eye-off"}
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
            colorProp={Colors.boldGreenGround}
            outlineProp={Colors.boldGreenGround}
            right={
              <TextInput.Icon
                icon={CPVisible ? "eye" : "eye-off"}
                color={Colors.iconGray}
                onPress={() => setCPVisible(!CPVisible)}
              />
            }
            error={passwordConfirmError}
            label={LanguageTranslation("RETYPE_PASSWORD", language)}
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            returnKeyType="next"
            onSubmitEditing={disable ? undefined : handleNext}
            secureTextEntry={CPVisible}
            textContentType="password"
          />
          <View style={styles.viewStyle}></View>
          {loading ? (
            <LoadingButton containerStyle={styles.LaSignupButton} />
          ) : (
            <Button
              style={styles.LaSignupButton}
              labelStyle={[styles.LaSignupButtonText, Typography.ButtonCopy]}
              type="primary"
              label={LanguageTranslation("SIGN_UP", language)}
              onPress={handleNext}
              disabled={disable}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SignUpScreen;
