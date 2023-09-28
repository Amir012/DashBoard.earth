import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import Colors from "constants/Colors";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
} from "../../services/state";
import BetaInput from "components/BetaInput";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import {
  ADD_USER_TO_PROGRAM,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_JOINED_TRACKS,
} from "modules/Program";
import {
  CREATE_USER_SETTINGS_AND_PROFILE,
  CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST,
  REGISTER,
  RegisterResponse,
} from "modules/Auth";
import { ACCESS_TOKEN } from "services/storage";
import LoadingButton from "components/LoadinButton";
import { analyticsService } from "services/analytics";
interface Props {
  navigation: any;
  route: any;
}

const SignUpBeta: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const passwordConfirmRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const [userId, setUserId] = useState("");
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const emailNameRef = useRef<HTMLButtonElement>(null);
  const [firstName, setFirstName] = useState("");
  const [loading, setLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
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
            const localStoreLanguage = await AsyncStorage.getItem(
              "Language"
            );

            analyticsService.track({
              event: "onboarding_account_created",
              eventProperties: {
                email: email,
                authentication_source: 'email',
                firstName: firstName,
              },
              userProperties: {
                language_code: localStoreLanguage ?? "",
                email: email,
                firstName: firstName,
              },
              userId,
            });
            analyticsService.setUser({
              userId: userId,
              email: email,
              firstName,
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
        let climate_interset: any = await AsyncStorage.getItem(
          "climiate_interest"
        );
        climate_interset = JSON.parse(climate_interset);
        if (registerResponse) {
          const { userId, accessToken } = registerResponse?.register?.apiToken;
          setLoading(true);
          setUserID(userId);
          setUserId(userId);
          await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
          await AsyncStorage.setItem("USER_ID", userId);
          await AsyncStorage.setItem("USER_EMAIL", email);
          const displayName = `${firstName}`;
          await createUserSettings({
            variables: {
              userId,
              displayName,
              firstName,
            },
          }).then(async (res: any) => {
            await AsyncStorage.setItem("COMPOST_MVP_LOGIN", "true");
            getCompostTrackFun(userId);
          });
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

  const createTrackMembership = (trackId: any) => {
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: userId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((response: any) => {
      analyticsService.track({
        event: "enrolled_in_MVP",
        userProperties: {
          enrolled_in_MVP: true,
        },
        userId,
      });
      navigation.reset({
        index: 0,
        routes: [{ name: "CompostRoot" }],
      });
    });
  };

  useEffect(() => {
    if (compostTrack?.tracks?.nodes?.length > 0) {
      console.log(compostTrack?.tracks?.nodes[0]?.id)
      const idExist = compostTrack?.userTracks?.nodes.find(
        (item: any) => compostTrack?.tracks?.nodes[0]?.id === item?.trackId
      );
      AsyncStorage.setItem("COMPOST_MVP_LOGIN", "true");
      if (!idExist) {
        createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: "CompostRoot" }],
        });
      }
    }
  }, [compostTrack]);

  return (
    <View style={styles.main_container}>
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
      <View style={{ paddingVertical: 10 }}>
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
          autoFocus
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
      </View>
        {loading ? (
          <LoadingButton containerStyle={styles.LaSignupButton} />
        ) : (
          <Button
            style={styles.LaSignupButton}
            labelStyle={[styles.LaSignupButtonText, Typography.ButtonCopy]}
            type="primary"
            label={LanguageTranslation(
              "CREATE_AN_ACCOUNT_AGREE_TO_TERMS",
              language
            )}
            onPress={handleNext}
            disabled={disable}
          />
        )}
    </View>
  );
};
export default SignUpBeta;
