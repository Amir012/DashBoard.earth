import React, { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  Text,
  KeyboardAvoidingView,
  Platform,
  View,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import Colors from "constants/Colors";
import Button from "components/Button";
import Input from "components/Input";
import { TextInput } from "react-native-paper";
import {
  LOGIN,
  IS_LOGGED_IN,
  USER_ID,
  LoginResponse,
  CURRENT_USER_DISPLAY_NAME,
  SOCIAL_LOGIN_NEW,
  GET_USER_ADDRESS,
  CREATE_USER_SETTINGS_AND_PROFILE,
  Create_User_Characteristic,
} from "modules/Auth";
import { ACCESS_TOKEN, storageService } from "services/storage";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { isEmailValid } from "./helpers";
import { LanguageTranslation } from "utils/LanguageData";
import {
  BranchParamsList,
  LanguageData,
  LocationTypeData,
  LoggedInUserEmail,
  LoggedInUserId,
  partnerTrackAvaiable,
  UserSavedLocationWithBound,
} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import CustomeLoadingButton from "components/CustomeLoadingButton";
import { styles } from "./styles";
import {
  AVAILABLE_PATH,
  GET_USER_EMAIL,
  GET_USER_LOCATION,
} from "modules/Program";
import CustomForgotButton from "./component/CustomForgotButton";
import TitleText from "components/TitleText";
import * as AppleAuthentication from "expo-apple-authentication";
import ButtonSocialLogin from "components/ButtonSocialLogin";
import AppleSvg from "assets/svg/apple.svg";
import GoogleSvg from "assets/svg/google.svg";
import FacebookSvg from "assets/svg/facebook.svg";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import {
  AccessToken,
  Profile,
  LoginManager,
  AppEventsLogger,
} from "react-native-fbsdk-next";
import LoadingButton from "components/LoadinButton";
import { CREATE_MEMBERSHIP_MUTATION, GET_ORGANIZATION } from "modules/Actions";
import { actionItemAnalytics } from "./component/AnalyticsFunction";
import global from "../../services/global";
import { Ionicons } from "@expo/vector-icons";
import LogRocket from "@logrocket/react-native";
import { AppsFlyer } from "constants/AppsFlyer";
import { analyticsService } from "services/analytics";
import { useUserSettings } from "context/UserProvider";
import { callBranchWithoutVariable } from "utils/Branch";
interface Props {
  navigation: any;
  route: any;
}

const SignInScreen: React.FC<Props> = ({ navigation, route }) => {
  const [visible, setVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);
  const [sourceLogin, setSourceLogin] = useState<any>(null);
  const [disable, setDisable] = useState(false);
  const [faceBookLoginSuccess, setFaceBookLoginSuccess] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);

  const client = useApolloClient();
  const { Segment } = useSegment();
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const locationTypeData = useRecoilValue(LocationTypeData);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const { syncTimezone } = useUserSettings();

  GoogleSignin.configure({
    webClientId:
      "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  });

  useEffect(() => {
    const notFilled = password?.length === 0 || email?.length === 0;
    setDisable(notFilled);
  }, [password, email]);

  const [charactertistic] = useMutation(Create_User_Characteristic);

  const [availablePath, { data: availAblePartnerTrack }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );

  const [login, { data: loginResponseSimple }] =
    useMutation<LoginResponse>(LOGIN);

  const [SocialLogin, { data: socialLoginResponse, error: socialLoginError }] =
    useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

  const [getUserDisplayName, { data: userData }] = useLazyQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [getUserEmail, { data: userEmailResponse, error: userEmailError }] =
    useLazyQuery(GET_USER_EMAIL, {
      fetchPolicy: "no-cache",
    });

  const [userAddress, { data: userAddressData, error: userAddressError }] =
    useLazyQuery(GET_USER_ADDRESS, {
      fetchPolicy: "network-only",
    });

  useEffect(() => {
    global.onBoardingNotification = true;
    global.onBoardingFlow = true;
  }, []);

  const signUpEvent = (eventName: any, source: any) => {
    analytics.track(eventName, {
      authentication_source: source,
    });
    Segment?.cio?.trackAnonymous({
      name: eventName,
      data: {
        authentication_source: source,
      },
    });
  };

  useEffect(() => {
    if (faceBookLoginSuccess) {
      (async () => {
        let User: any;
        if (Platform.OS === "android") {
          let token = await AccessToken.getCurrentAccessToken();
          const response = await fetch(
            "https://graph.facebook.com/v2.5/me?fields=id,email,name,friends&access_token=" +
              token?.accessToken
          );
          User = await response.json();
          setEmail(User?.email);
        }
        await Profile.getCurrentProfile().then(function (currentProfile) {
          if (currentProfile) {
            setFirstName(currentProfile?.firstName || User?.first_name);
            setLastName(currentProfile?.lastName || User?.last_name);
            setEmail(currentProfile?.email || User?.email);
            SocialLogin({
              variables: {
                email: currentProfile?.email || User?.email,
                socialType: "FACEBOOK",
                socialid: currentProfile?.userID,
              },
            }).then(async (response: any) => {
              await storageService.setAccessToken(
                response?.data?.socialSignon?.result?.apitoken?.accessToken
              );
              await storageService.setUserId(
                response?.data?.socialSignon?.result?.apitoken?.userId
              );
              syncTimezone();
            });
            setSourceLogin("Facebook");
            setFaceBookLoginSuccess(false);
          } else {
            setFaceBookLoading(false);
          }
        });
      })();
    }
  }, [faceBookLoginSuccess]);

  const facebookLogin = async () => {
    try {
      signUpEvent("sign_in_with_clicked", "Facebook");
      setFaceBookLoading(true);
      AppEventsLogger.logPurchase(15, "USD");
      LoginManager.logOut();
      if (Platform.OS === "android") {
        LoginManager.setLoginBehavior("web_only");
      }
      await LoginManager.logInWithPermissions(["public_profile", "email"])
        .then(async (result: any) => {
          if (result.isCancelled) {
            setFaceBookLoading(false);
          } else {
            setFaceBookLoginSuccess(true);
          }
        })
        .catch((e) => {
          setFaceBookLoading(false);
        });
    } catch (e) {
      setFaceBookLoading(false);
    }
  };

  const handleNext = () => {
    if (!isEmailValid(email)) {
      setEmailError(LanguageTranslation("email_incorrect_format", language));
      return;
    }
    setLoading(true);
    signUpEvent("sign_in_with_clicked", "Email");
    setSourceLogin("Email");
    login({ variables: { email, password } });
  };

  useEffect(() => {
    if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_GOOGLE"
    ) {
      alert("You already registered with this email address on Google");
      reloadingFalse();
    } else if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_FACEBOOK"
    ) {
      alert("You already registered with this email address on Facebook");
      reloadingFalse();
    } else if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_APPLE"
    ) {
      alert("You already registered with this email address on Apple");
      reloadingFalse();
    } else if (
      socialLoginError?.toString() === "Error: SOCIALID_EXISTS_DIFF_EMAIL"
    ) {
      alert("You already registered with this email on other platform");
      reloadingFalse();
    } else if (socialLoginError?.toString() === "Error: ACCOUNT_NOT_EXISTS") {
      alert(
        LanguageTranslation("SOCIAL_LOG_IN_NO_ACCOUNT_SUB_TITLE", language)
      );
      navigation?.replace("SignUpSocialScreen");
    }
  }, [socialLoginError]);

  const reloadingFalse = () => {
    setGoogleLoading(false);
    setFaceBookLoading(false);
    setAppleLoading(false);
    setLoading(false);
  };

  const appleLogin = async () => {
    let credential: any;
    try {
      setAppleLoading(true);
      signUpEvent("sign_in_with_clicked", "Apple");
      credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      setFirstName(credential?.fullName?.givenName || "");
      setLastName(credential?.fullName?.familyName || "");
      setEmail(credential?.email || "");
      SocialLogin({
        variables: {
          email: credential?.email || "",
          socialType: "APPLE",
          socialid: credential?.user,
        },
      })
        .then(async (response: any) => {
          await storageService.setAccessToken(
            response?.data?.socialSignon?.result?.apitoken?.accessToken
          );
          await storageService.setUserId(
            response?.data?.socialSignon?.result?.apitoken?.userId
          );
          syncTimezone();
        })
        .catch((e: any) => {
          if (!credential?.email && credential) {
            setAppleLoading(false);
            navigation.navigate("GetEmailScreen", {
              locationData,
              Social_SignUp_Data: credential,
              data: {},
            });
          }
        });
      setSourceLogin("Apple");
    } catch (e: any) {
      if (!credential?.email && credential) {
        navigation.navigate("GetEmailScreen", {
          locationData,
          Social_SignUp_Data: credential,
          data: {},
        });
      }
      setAppleLoading(false);
    }
  };

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      setFirstName(userInfo?.user?.givenName || "");
      setLastName(userInfo?.user?.familyName || "");
      setEmail(userInfo?.user?.email || "");
      SocialLogin({
        variables: {
          email: userInfo?.user?.email || "",
          socialid: userInfo?.user?.id,
          socialType: "GOOGLE",
        },
      }).then(async (response: any) => {
        await storageService.setAccessToken(
          response?.data?.socialSignon?.result?.apitoken?.accessToken
        );
        await storageService.setUserId(
          response?.data?.socialSignon?.result?.apitoken?.userId
        );
        syncTimezone();
      });
      setSourceLogin("Google");
    } catch (error: any) {
      setGoogleLoading(false);
    }
  };

  const googleLogin = async () => {
    setGoogleLoading(true);
    signUpEvent("sign_in_with_clicked", "Google");
    signIn();
  };

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  useEffect(() => {
    (async () => {
      let userID = await storageService.getUserId();
      if (userID) {
        setUserId(userID);
      }
    })();
  }, [loginResponseSimple, socialLoginResponse]);

  useEffect(() => {
    if (availAblePartnerTrack) {
      LogRocket.identify(userData?.getCurrentUser?.id, {
        name: userData?.getCurrentUser?.userSetting?.firstName,
        email: email,
      });
      if (availAblePartnerTrack?.tracks?.totalCount > 0) {
        setPartnerTrackAvaiable(true);
      } else {
        setPartnerTrackAvaiable(false);
      }
      setLoading(false);
      global.onBoardingNotification === true;
      navigation.reset({
        index: 0,
        routes: [{ name: "Root" }],
      });
    }
  }, [availAblePartnerTrack]);

  useEffect(() => {
    if (locationData && !locationLoading && userData) {
      setUserSavedLocationWithBound(locationData);
      Segment?.cio?.identify(userData?.getCurrentUser?.id, {
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        email: email,
      });
      analytics.getPeople().set({
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        $email: email,
        date: new Date().toDateString(),
      });
      analytics.alias("create_alias", userData?.getCurrentUser?.id);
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
  }, [locationData, locationLoading, userData]);

  useEffect(() => {
    (async () => {
      if (
        socialLoginResponse &&
        socialLoginResponse?.socialSignon?.result?.isNewUser
      ) {
        let userID =
          socialLoginResponse?.socialSignon?.result?.apitoken?.userId ||
          socialLoginResponse?.registerSocial?.apiToken?.userId;
        await userAddress({
          variables: {
            userId: userID,
          },
        });
        await getUserEmail({
          variables: {
            userId: userID,
          },
        });
      }
    })();
  }, [socialLoginResponse]);

  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );

  useEffect(() => {
    if (userEmailResponse && userAddressData) {
      let response = socialLoginResponse;
      if (firstName !== "" && lastName !== "" && email) {
        successCallFun(response, email, firstName, lastName);
      } else {
        successCallFun(
          response,
          userEmailResponse?.user?.emailsByOwnerId?.nodes[0]?.email,
          userEmailResponse?.getCurrentUser?.userSetting?.firstName,
          userEmailResponse?.getCurrentUser?.userSetting?.lastName
        );
      }
    }
  }, [userEmailResponse, userAddressData, userAddressError, userEmailError]);

  const successCallFun = (
    response: any,
    userEmail: any,
    firstName: any,
    lastName: any
  ) => {
    (async () => {
      let userId =
        response?.socialSignon?.result?.apitoken?.userId ||
        response?.registerSocial?.apiToken?.userId;
      if (response) {
        const localStoreLanguage = await AsyncStorage.getItem("Language");

        if (
          ParamsList?.orgHomePage ||
          ParamsList?.trackId ||
          ParamsList?.actionId
        ) {
          actionItemAnalytics(ParamsList, userId, userEmail, Segment);
        }
        const userId = response?.socialSignon?.result?.apitoken?.userId;
        analyticsService.setCioUserProfile(
          userId,
          {
            language_code: localStoreLanguage ?? "",
            first_name: firstName,
            last_name: lastName,
            email: userEmail,
          }
        );
        analyticsService.setMixpanelUserId(userId, {});
        analyticsService.setMixpanelUserProfile(
          {
            language_code: localStoreLanguage ?? "",
            first_name: firstName,
            last_name: lastName,
            $email: userEmail,
          }
        );



        analyticsService.track({
          event: "onboarding_account_created",
          eventProperties: {
            authentication_source: sourceLogin,
          },
          userId: userId,
        });

        callBranchWithoutVariable("onboarding_account_created");
        const eventName = "af_complete_registration";
        const eventValues = { af_registration_method: sourceLogin };
        AppsFlyer(eventName, eventValues);
        if (localStoreLanguage) {
          Segment?.cio?.identify(userId, {
            language_code: localStoreLanguage,
            email: userEmail || "",
          });
          analytics.getPeople().set({
            language_code: localStoreLanguage,
          });
        }
      }
      if (ParamsList?.orgId) {
        createMembership({
          variables: {
            actorId: userId,
            entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
          },
          refetchQueries: [GET_ORGANIZATION],
        }).then((res) => {
          if (res?.data?.createMembership?.membership?.entity?.displayName) {
            analytics
              .getPeople()
              .union("org_memberships", [
                res?.data?.createMembership?.membership?.entity?.displayName,
              ]);
          }
        });
      }
      signUpSuccess(response, userEmail, firstName, lastName);
    })();
  };

  const signUpSuccess = (
    response: any,
    userEmail: any,
    firstName: any,
    lastName: any
  ) => {
    (async () => {
      if (response) {
        const { userId, accessToken } =
          response?.socialSignon?.result?.apitoken ||
          response?.registerSocial?.apiToken;
        setUserId(userId);
        setUserEmail(userEmail);
        await storageService.setAccessToken(accessToken);
        await storageService.setUserId(userId);
        await AsyncStorage.setItem("USER_EMAIL", userEmail);
        syncTimezone();
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });

        if (!userEmailResponse?.getCurrentUser?.userSetting) {
          if (response?.socialSignon?.result?.isNewUser || !socialLoginError) {
            let location: any = await AsyncStorage.getItem("LOCATION");
            let climate_interset: any =
              await storageService.getClimateInterest();
            climate_interset = JSON.parse(climate_interset);
            location = JSON.parse(location);
            const displayName = `${firstName} ${lastName
              ?.charAt(0)
              ?.toUpperCase()}`;
            await createUserSettings({
              variables: {
                userId,
                displayName: displayName || "",
                firstName: firstName || "",
                lastName: lastName || "",
                location:
                  {
                    type: "Point",
                    coordinates: [location?.lat, location?.lng],
                  } || "",
                neighborhood: "",
              },
            }).then(async (res: any) => {
              analytics.identify(userId);
              analytics.alias("create_alias", userId);
              analytics.getPeople().set({
                first_name: firstName,
                last_name: lastName,
                $email: userEmail,
                date: new Date().toDateString(),
              });
              Segment?.cio?.identify(userId, {
                first_name: firstName,
                last_name: lastName,
                email: userEmail,
              });
              await AsyncStorage.setItem(
                "ID",
                res?.data?.createUserSetting?.userSetting?.id
              );
              await AsyncStorage.setItem("ADDRESS", "false");
              LogRocket.identify(userData?.getCurrentUser?.id, {
                name: userData?.getCurrentUser?.userSetting?.firstName,
                email: email,
              });
              await charactertistic({
                variables: {
                  userId: userId,
                  climateInterest: climate_interset,
                },
              });
              navigation.reset({
                index: 0,
                routes: [{ name: "Root" }],
              });
            });
          }
        } else {
          if (userAddressData?.user?.addressesByOwnerId?.nodes?.length <= 0) {
            LogRocket.identify(userData?.getCurrentUser?.id, {
              name: userData?.getCurrentUser?.userSetting?.firstName,
              email: email,
            });
            await AsyncStorage.setItem("ADDRESS", "false");
            navigation.replace("Root");
          }
        }
      }
    })();
    setLoading(false);
    setGoogleLoading(false);
    setFaceBookLoading(false);
    setAppleLoading(false);
  };

  useEffect(() => {
    (async () => {
      let simpleLogin = false;
      let loginResponse: any = loginResponseSimple || socialLoginResponse;
      if (
        socialLoginResponse &&
        socialLoginResponse?.socialSignon?.result?.isNewUser
      ) {
        simpleLogin = true;
      }
      if (loginResponse && !simpleLogin) {
        if (!socialLoginResponse) {
          if (!loginResponse?.login?.apiToken) {
            setLoading(false);
            alert("Error" + " Invalid email or password");
            return;
          }
        } else {
          if (!loginResponse?.socialSignon?.result?.apitoken) {
            setLoading(false);
            alert("Error" + " Invalid email or password");
            return;
          }
        }
        const { userId, accessToken } =
          loginResponse?.login?.apiToken ||
          loginResponse?.socialSignon?.result?.apitoken;
        await storageService.setAccessToken(accessToken);
        await storageService.setUserId(userId);
        await AsyncStorage.setItem("ADDRESS", "true");
        await AsyncStorage.setItem("USER_EMAIL", email);
        if (email?.toLowerCase() === "joris+1001@dashboard.earth") {
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
        }
        syncTimezone();
        const localStoreLanguage = await AsyncStorage.getItem("Language");
        analytics.identify(userId);
        analytics.alias("create_alias", userId);
        if (localStoreLanguage) {
          Segment?.cio?.identify(userId, {
            language_code: localStoreLanguage,
            email: email,
          });
          analytics.getPeople().set({
            language_code: localStoreLanguage,
          });
        }
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        client.writeQuery({
          query: IS_LOGGED_IN,
          data: {
            isLoggedIn: await AsyncStorage.getItem(ACCESS_TOKEN),
          },
        });
        setUserId(userId);
        setUserEmail(email);
        analyticsService.track({
          event: "login",
          eventProperties: {
            "logged in": true,
          },
          userId,
        });

        syncTimezone();
        if (sourceLogin) {
          analyticsService.setMixpanelUserId(userId, {
            userProperties: {
              language_code: localStoreLanguage ?? "",
              email,
              firstName,
              lastName,
            }
          });

          analyticsService.track({
            event: "signed_in_successfully",
            eventProperties: {
              authentication_source: sourceLogin,
            },
            userId,
          });
        }
        await getUserDisplayName();
        await getUserLocation({ variables: { userId } });
      }
      setGoogleLoading(false);
      setFaceBookLoading(false);
      setAppleLoading(false);
    })();
  }, [loginResponseSimple, socialLoginResponse]);

  const handleBakc = () => {
    if (route?.params?.backIcon) {
      navigation.pop();
    } else {
      navigation.replace("AnonymousLogin");
    }
  };

  return (
    <View style={[styles.SignIncontainer]}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContainer}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          <TouchableOpacity
            style={[{ paddingHorizontal: 8 }, styles.back_logo]}
            onPress={handleBakc}
          >
            <Ionicons
              name="chevron-back-sharp"
              size={30}
              color={Colors.black}
            />
          </TouchableOpacity>
          <TitleText style={styles.WelcomText}>
            {LanguageTranslation("LOG_IN_title", language) || "WELCOME"}
          </TitleText>
          <Text style={styles.headerText}>
            {LanguageTranslation("LOG_IN_PLEASE", language) ||
              "Please log in to your account"}
          </Text>
          {googleLoading ? (
            <CustomeLoadingButton
              indicatorColor={Colors.primaryGround900}
              containerStyle={styles.buttonSocialLoginStyle}
            />
          ) : (
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyle}
              type="primary"
              SocialSvg={GoogleSvg}
              labelStyle={styles.buttonTextSocial}
              label={
                LanguageTranslation("LOG_IN_CONTINUE_GOOGLE", language) ||
                "LOG IN WITH GOOGLE"
              }
              onPress={googleLogin}
              disabled={false}
            />
          )}
          {faceBookLoading ? (
            <CustomeLoadingButton
              indicatorColor={Colors.primaryGround900}
              containerStyle={styles.buttonSocialLoginStyle}
            />
          ) : (
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyle}
              type="primary"
              SocialSvg={FacebookSvg}
              labelStyle={styles.buttonTextSocial}
              label={
                LanguageTranslation("LOG_IN_CONTINUE_FACEBOOK", language) ||
                "LOG IN WITH FACEBOOK"
              }
              onPress={facebookLogin}
              disabled={false}
            />
          )}
          {Platform.OS === "ios" ? (
            <>
              {appleLoading ? (
                <CustomeLoadingButton
                  indicatorColor={Colors.primaryGround900}
                  containerStyle={styles.buttonSocialLoginStyle}
                />
              ) : (
                <ButtonSocialLogin
                  style={styles.buttonSocialLoginStyle}
                  type="primary"
                  SocialSvg={AppleSvg}
                  labelStyle={styles.buttonTextSocialApple}
                  label={
                    LanguageTranslation("LOG_IN_CONTINUE_APPLE", language) ||
                    "LOG IN WITH APPLE"
                  }
                  onPress={appleLogin}
                  disabled={false}
                />
              )}
            </>
          ) : null}
          <View style={styles.container}>
            <View style={styles.line} />
            <Text style={styles.orText}>
              {LanguageTranslation("LOG_IN_OR", language) || "Or"}
            </Text>
            <View style={styles.line} />
          </View>
          <Input
            right={<TextInput.Icon name={"email"} color={Colors.iconGray} />}
            label={LanguageTranslation("EMAIL", language)}
            error={emailError}
            value={email}
            colorProp={Colors.boldGreenGround}
            outlineProp={Colors.boldGreenGround}
            onChangeText={setEmail}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label={LanguageTranslation("PASSWORD", language)}
            right={
              <TextInput.Icon
                name={visible ? "eye" : "eye-off"}
                onPress={() => setVisible(!visible)}
                color={Colors.iconGray}
              />
            }
            colorProp={Colors.boldGreenGround}
            outlineProp={Colors.boldGreenGround}
            ref={passwordRef}
            value={password}
            onChangeText={setPassword}
            returnKeyType="next"
            onSubmitEditing={disable ? undefined : handleNext}
            secureTextEntry={visible}
            textContentType="password"
          />
          <CustomForgotButton navigation={navigation} />
          {loading ? (
            <LoadingButton containerStyle={styles.button} />
          ) : (
            <Button
              style={[styles.button, { marginBottom: 25 }]}
              type="primary"
              labelStyle={styles.buttonText}
              label={LanguageTranslation("LOG_IN", language)}
              onPress={handleNext}
              disabled={disable}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};
export default SignInScreen;
