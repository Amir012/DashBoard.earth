import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Colors from "constants/Colors";
import Button from "components/Button";
import global from "../../services/global";
import { useRecoilValue, useSetRecoilState } from "recoil";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import { styles } from "./styles";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import { isEmailValid, isPasswordValid, isNameValid } from "../Auth/helpers";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  NonCompostFlow,
  compostTrackData,
  compostTrackExist,
} from "../../services/state";
import BetaInput from "components/BetaInput";
import { useLazyQuery, useMutation } from "@apollo/client";
import {
  ADD_USER_TO_PROGRAM,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_JOINED_TRACKS,
} from "modules/Program";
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
import { ScrollView } from "react-native-gesture-handler";
interface Props {
  navigation: any;
  route: any;
}

const SignUpBeta: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const [userId, setUserId] = useState("");
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const nonCompostFlow = useRecoilValue(NonCompostFlow);
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const lastNameRef = useRef<HTMLButtonElement>(null);
  const emailNameRef = useRef<HTMLButtonElement>(null);
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);

  const [register, { data: registerResponse, error: registerError }] =
    useMutation<RegisterResponse>(REGISTER);

  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST
  );

  const { syncTimezone } = useUserSettings();

  useEffect(() => {
    const notFilled =
      password?.length === 0 || email?.length === 0 || firstName?.length === 0;
    setDisable(notFilled);
  }, [password, email, firstName]);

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

            setUserEmail(email);
          }
        })();
      });
  }, [email, password]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (passwordError) setPasswordError(undefined);
  }, [email, firstName, password]);

  useEffect(() => {
    if (registerResponse) {
      (async () => {
        let climate_interset: any = await storageService.getClimateInterest();
        climate_interset = JSON.parse(climate_interset);
        if (registerResponse) {
          const { userId, accessToken } = registerResponse?.register?.apiToken;
          setLoading(true);
          setUserID(userId);
          setUserId(userId);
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
          }).then(async (res: any) => {
            await storageService.setCompostMVP("true");
            getCompostTrackFun(userId);
          });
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

  const createTrackMembership = (trackId: any) => {
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: userId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((response: any) => {
      analyticsService.setMixpanelUserProfile({
        enrolled_in_MVP: true,
      });
      analyticsService.setCioUserProfile(userId, {
        enrolled_in_MVP: true,
        email: email,
      });
      analyticsService.track({
        event: "enrolled_in_MVP",
        userId,
      });

      setCompostTrack(true);
      navigation.reset({
        index: 0,
        routes: [{ name: "CompostRoot" }],
      });
    });
  };

  useEffect(() => {
    if (compostTrack?.tracks?.nodes?.length > 0) {
      setCompostTrackData(compostTrack);
      const idExist = compostTrack?.userTracks?.nodes.find(
        (item: any) => compostTrack?.tracks?.nodes[0]?.id === item?.trackId
      );
      storageService.setCompostMVP("true");
      if (!idExist) {
        if (nonCompostFlow === true) {
          setCompostTrack(false);
          navigation.navigate("CompostRoot", {
            screen: "Explore",
          });
        } else {
          createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
        }
      } else {
        setCompostTrack(true);
        navigation.reset({
          index: 0,
          routes: [{ name: "CompostRoot" }],
        });
      }
    }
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
            placeholder={LanguageTranslation("SIGN_UP_PASSWORD", language)}
            error={passwordError}
            outlineProp={Colors.primaryGround900}
            colorProp={Colors.primaryGround900}
            value={password}
            onChangeText={setPassword}
            returnKeyType="next"
            onSubmitEditing={disable ? undefined : handleNext}
            secureTextEntry={true}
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
              label={LanguageTranslation("SIGN_UP_WITH_EMAIL_CTA", language)}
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
