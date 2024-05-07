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
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import { ACCESS_TOKEN, storageService } from "services/storage";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { isEmailValid } from "../Auth/helpers";
import { LanguageTranslation } from "utils/LanguageData";
import {
  BranchParamsList,
  compostTrackData,
  compostTrackExist,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  NonCompostFlow,
  partnerTrackAvaiable,
  UserSavedLocationWithBound,
} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import CustomeLoadingButton from "components/CustomeLoadingButton";
import { styles } from "./styles";
import {
  AVAILABLE_PATH,
  GET_USER_EMAIL,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_LOCATION,
} from "modules/Program";
import CustomForgotButton from "../Auth/component/CustomForgotButton";
import TitleText from "components/TitleText";
import * as AppleAuthentication from "expo-apple-authentication";
import ButtonSocialLogin from "components/ButtonSocialLogin";
import AppleSvg from "assets/svg/apple.svg";
import GoogleSvg from "assets/svg/google.svg";
import FacebookSvg from "assets/svg/facebook.svg";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import {
  AccessToken,
  Profile,
  LoginManager,
  AppEventsLogger,
} from "react-native-fbsdk-next";
import LoadingButton from "components/LoadinButton";
import { CREATE_MEMBERSHIP_MUTATION, GET_ORGANIZATION } from "modules/Actions";
import { actionItemAnalytics } from "../Auth/component/AnalyticsFunction";
import global from "../../services/global";
import LogRocket from "@logrocket/react-native";
import { AppsFlyer } from "constants/AppsFlyer";
import BetaInput from "components/BetaInput";
import { useUserSettings } from "context/UserProvider";
import { callBranchWithoutVariable } from "utils/Branch";
import * as LinkingExpo from "expo-linking";
import extractPathFromURL from "@react-navigation/native/src/extractPathFromURL";
import { useLinkTo } from "@react-navigation/native";
interface Props {
  navigation: any;
  route: any;
}

const CompostSignInScreen: React.FC<Props> = ({ navigation, route }) => {
  const [visible, setvisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const nonCompostFlow = useRecoilValue(NonCompostFlow);
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [appleLoading, setAppleLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [sourceLogin, setSourceLogin] = useState<any>(null);
  const [disable, setDisable] = useState(false);
  const [faceBookLoginSuccess, setFaceBookLoginSuccess] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const { syncTimezone } = useUserSettings();

  const client = useApolloClient();
  const { Segment } = useSegment();
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [userIdIs, setUserId] = useState("");
  const setUserIdRecoil = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const linkTo = useLinkTo();

  GoogleSignin.configure({
    webClientId:
      "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  });

  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );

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

  const handleFaceBookLoginSuccess = async () => {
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
    const currentProfile = await Profile.getCurrentProfile();

    if (currentProfile) {
      setFirstName(currentProfile?.firstName || User?.first_name);
      setLastName(currentProfile?.lastName || User?.last_name);
      setEmail(currentProfile?.email || User?.email);
      const response = await SocialLogin({
        variables: {
          email: currentProfile?.email || User?.email,
          socialType: "FACEBOOK",
          socialid: currentProfile?.userID,
        },
      });
      await storageService.setAccessToken(
        response?.data?.socialSignon?.result?.apitoken?.accessToken
      );
      await storageService.setUserId(
        response?.data?.socialSignon?.result?.apitoken?.userId
      );
      AppsFlyer("af_signed_in_successfully", {
        authentication_source: "Facebook",
        user_id: response?.data?.socialSignon?.result?.apitoken?.userId,
      });
      syncTimezone();
      setSourceLogin("Facebook");
      setFaceBookLoginSuccess(false);
    } else {
      setFaceBookLoading(false);
    }
  };

  useEffect(() => {
    if (faceBookLoginSuccess) {
      handleFaceBookLoginSuccess();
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

      try {
        const result = await LoginManager.logInWithPermissions([
          "public_profile",
          "email",
        ]);
        if (result.isCancelled) {
          setFaceBookLoading(false);
        } else {
          setFaceBookLoginSuccess(true);
        }
      } catch (e) {
        console.log(e);
        setFaceBookLoading(false);
      }
    } catch (e) {
      setFaceBookLoading(false);
    }
  };

  const handleNext = async () => {
    if (!isEmailValid(email)) {
      setEmailError(LanguageTranslation("email_incorrect_format", language));
      return;
    }
    setLoading(true);
    signUpEvent("sign_in_with_clicked", "Email");
    setSourceLogin("Email");
    login({ variables: { email, password } });
    AppsFlyer("af_signed_in_successfully", {
      authentication_source: "Email",
      user_id: await storageService.getUserId(),
    });
  };

  useEffect(() => {
    if (
      socialLoginError?.toString().endsWith("EMAIL_EXISTS_DIFF_SOCIALTYPE_GOOGLE")
    ) {
      alert("You already registered with this email address on Google");
      reloadingFalse();
    } else if (
      socialLoginError?.toString().endsWith("EMAIL_EXISTS_DIFF_SOCIALTYPE_FACEBOOK")
    ) {
      alert("You already registered with this email address on Facebook");
      reloadingFalse();
    } else if (
      socialLoginError?.toString().endsWith("EMAIL_EXISTS_DIFF_SOCIALTYPE_APPLE")
    ) {
      alert("You already registered with this email address on Apple");
      reloadingFalse();
    } else if (
      socialLoginError?.toString().endsWith("SOCIALID_EXISTS_DIFF_EMAIL")
    ) {
      alert("You already registered with this email on other platform");
      reloadingFalse();
    } else if (socialLoginError?.toString().endsWith("ACCOUNT_NOT_EXISTS")) {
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
          AppsFlyer("af_signed_in_successfully", {
            authentication_source: "Apple",
            user_id: response?.data?.socialSignon?.result?.apitoken?.userId
          });
        })
        .catch((e: any) => {
          if (!credential?.email && credential) {
            setAppleLoading(false);
            navigation.navigate("GetEmailScreen", {
              locationData,
              Social_SignUp_Data: credential,
              compsotMVP: true,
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
          ompsotMVP: true,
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
        AppsFlyer("af_signed_in_successfully", {
          authentication_source: "Google",
          user_id: response?.data?.socialSignon?.result?.apitoken?.userId
        });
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
        setUserIdRecoil(userID);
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
      getCompostTrackFun(userIdIs);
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

        callBranchWithoutVariable("onboarding_account_created");
        const eventName = "af_onboarding_account_created";
        const eventValues = { authentication_source: sourceLogin };
        AppsFlyer(`af_${eventName}`, eventValues);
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
        setUserIdRecoil(userId);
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
              getCompostTrackFun(userId);
            });
          }
        } else {
          if (userAddressData?.user?.addressesByOwnerId?.nodes?.length <= 0) {
            LogRocket.identify(userData?.getCurrentUser?.id, {
              name: userData?.getCurrentUser?.userSetting?.firstName,
              email: email,
            });
            getCompostTrackFun(userId);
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
        await AsyncStorage.setItem("USER_EMAIL", email);

        syncTimezone();

        if (email?.toLowerCase() === "joris+1001@dashboard.earth") {
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
        }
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
        setUserIdRecoil(userId);
        setUserId(userId);
        setUserEmail(email);
        analyticsService.track({
          event: "login",
          eventProperties: {
            "logged in": true,
          },
          userId,
        });

        if (sourceLogin) {
          analyticsService.setCioUserProfile(userId, {
            language_code: localStoreLanguage ?? "",
            first_name: firstName,
            last_name: lastName,
            email: email,
          });
          analyticsService.setMixpanelUserId(userId, {
            language_code: localStoreLanguage ?? "",
            email,
            firstName,
            lastName,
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
              const pathWithSlash = path.startsWith("/") ? path : "/" + path;
              linkTo(pathWithSlash);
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
          setCompostTrack(true);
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
                navigation.replace("TrackingRoot", {
                  screen: "Track",
                });
              } else {
                const pathWithSlash = path.startsWith("/") ? path : "/" + path;
                linkTo(pathWithSlash);
              }
            } else {
              navigation.reset({
                index: 0,
                routes: [{ name: "TrackingRoot" }],
              });
            }
          } else {
            navigation.reset({
              index: 0,
              routes: [{ name: "TrackingRoot" }],
            });
          }
        }
      }
    })();
  }, [compostTrack]);

  return (
    <View style={[styles.mainContainer]}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.LoginIn_scrollview}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={{ paddingHorizontal: 16 }}>
            <TouchableOpacity
              style={styles.back_button_touch}
              onPress={() => navigation.goBack()}
            >
              <BackIcon />
            </TouchableOpacity>
          </View>
          <TitleText style={styles.Welcome}>
            {LanguageTranslation("LOGIN_HEADER", language)}
          </TitleText>
          <Text style={styles.sub_header}>
            {LanguageTranslation("LOGIN_SUBHEADER", language) ||
              "Please log in to your account"}
          </Text>
          {googleLoading ? (
            <CustomeLoadingButton
              indicatorColor={Colors.primaryGround900}
              containerStyle={styles.buttonSocialLoginStyleSignIn}
            />
          ) : (
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyleSignIn}
              type="primary"
              SocialSvg={GoogleSvg}
              gradient={true}
              labelStyle={styles.buttonTextSocial}
              label={LanguageTranslation("LOGIN_GOOGLE", language)}
              onPress={googleLogin}
              disabled={false}
            />
          )}
          {faceBookLoading ? (
            <CustomeLoadingButton
              indicatorColor={Colors.primaryGround900}
              containerStyle={styles.buttonSocialLoginStyleSignIn}
            />
          ) : (
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyleSignIn}
              type="primary"
              SocialSvg={FacebookSvg}
              gradient={true}
              labelStyle={styles.buttonTextSocial}
              label={LanguageTranslation("LOGIN_FACEBOOK", language)}
              onPress={facebookLogin}
              disabled={false}
            />
          )}
          {Platform.OS === "ios" ? (
            <>
              {appleLoading ? (
                <CustomeLoadingButton
                  indicatorColor={Colors.primaryGround900}
                  containerStyle={styles.buttonSocialLoginStyleSignIn}
                />
              ) : (
                <ButtonSocialLogin
                  style={styles.buttonSocialLoginStyleSignIn}
                  type="primary"
                  gradient={true}
                  SocialSvg={AppleSvg}
                  labelStyle={[styles.buttonTextSocialApple, { marginTop: 6 }]}
                  label={LanguageTranslation("LOGIN_APPLE", language)}
                  onPress={appleLogin}
                  disabled={false}
                />
              )}
            </>
          ) : null}
          <View style={styles.Or_container}>
            <View style={styles.Compost_login_line} />
            <Text style={styles.compost_login_text}>
              {LanguageTranslation("LOGIN_OR", language) || "Or"}
            </Text>
            <View style={styles.Compost_login_line} />
          </View>
          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            placeholder={LanguageTranslation("LOGIN_ENTER_EMAIL", language)}
            error={emailError}
            inputStyle={styles.InputField}
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
            value={email}
            onChangeText={setEmail}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <BetaInput
            errorContainer={{ marginLeft: 11 }}
            inputStyle={styles.InputField}
            ref={passwordRef}
            placeholder={LanguageTranslation("LOGIN_ENTER_PASSWORD", language)}
            outlineProp={Colors.boldGreenGround}
            colorProp={Colors.boldGreenGround}
            value={password}
            onChangeText={setPassword}
            returnKeyType="next"
            onSubmitEditing={disable ? undefined : handleNext}
            secureTextEntry={visible}
            textContentType="password"
            passwordIcon={true}
            passwordIconfunction={() => setvisible(!visible)}
          />
          <CustomForgotButton
            navigation={navigation}
            stylesCustom={true}
            text={"Forgot_password"}
          />
          {loading ? (
            <LoadingButton
              containerStyle={[styles.Compost_button, { marginBottom: 25 }]}
            />
          ) : (
            <Button
              style={[styles.Compost_button, { marginBottom: 25 }]}
              type="primary"
              disabled={disable}
              labelStyle={styles.buttonTextCompost}
              label={LanguageTranslation("LOG_IN", language)}
              onPress={handleNext}
              button_compost={true}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};
export default CompostSignInScreen;
