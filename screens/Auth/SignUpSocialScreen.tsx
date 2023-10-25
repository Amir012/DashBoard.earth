import React, { useEffect, useState } from "react";
import { Text, View, Platform, Image, TouchableOpacity } from "react-native";
import LogRocket from "@logrocket/react-native";
import Colors from "constants/Colors";
import Constants from "expo-constants";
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
import { styles, userIntrestStyle } from "./styles";
import ButtonSocialLogin from "components/ButtonSocialLogin";
import TitleText from "components/TitleText";
import AppleSvg from "assets/svg/apple.svg";
import GoogleSvg from "assets/svg/google.svg";
import FacebookSvg from "assets/svg/facebook.svg";
import SignUp from "assets/svg/SignUp.svg";
import * as AppleAuthentication from "expo-apple-authentication";
import AsyncStorage from "@react-native-async-storage/async-storage";
import global from "../../services/global";
import {
  CREATE_USER_SETTINGS_AND_PROFILE,
  CURRENT_USER_DISPLAY_NAME,
  Create_User_Characteristic,
  GET_USER_ADDRESS,
  IS_LOGGED_IN,
  LoginResponse,
  SOCIAL_LOGIN,
  SOCIAL_LOGIN_NEW,
  USER_ID,
  Update_User_characteristic,
} from "modules/Auth";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import {
  CREATE_MEMBERSHIP_MUTATION,
  CREATE_USER_LOCATION,
  GET_ORGANIZATION,
} from "modules/Actions";
import { ACCESS_TOKEN, storageService } from "services/storage";
import CustomeLoadingButton from "components/CustomeLoadingButton";
import {
  AVAILABLE_PATH,
  GET_USER_EMAIL,
  GET_USER_LOCATION,
} from "modules/Program";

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
import { EsTermsURI, termsURI } from "services/links";
import { actionItemAnalytics } from "./component/AnalyticsFunction";
import { Ionicons } from "@expo/vector-icons";
import { AppsFlyer } from "constants/AppsFlyer";
import { useUserSettings } from "context/UserSettingsProvider";
import { callBranchWithoutVariable } from "utils/Branch";
interface Props {
  navigation: any;
  route: any;
}
const SignUpSocialScreen: React.FC<Props> = ({ navigation, route }) => {
  GoogleSignin.configure({
    webClientId:
      "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  });

  const data = route?.params?.data;
  const language = useRecoilValue(LanguageData);
  const [loading, setLoading] = useState(false);
  const [socialLoginPlatform, setSocialLoginPlatform] = useState("");
  const [socialPlatformData, setSocialPlatformData] = useState<any>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [faceBookLoginSuccess, setFaceBookLoginSuccess] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [defaultLanguage, setDefaultLanguage] = useState();
  const locationTypeData = useRecoilValue(LocationTypeData);
  const [signUpSuccessCalled, setSignUpSuccessCalled] = useState(false);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const [getUserEmail, { data: userEmailResponse }] = useLazyQuery(
    GET_USER_EMAIL,
    {
      fetchPolicy: "no-cache",
    }
  );
  const [Updatecharactertistic] = useMutation(Update_User_characteristic);
  const [
    getUserLocation,
    { data: locationData, loading: locationLoading, error: locationError },
  ] = useLazyQuery(GET_USER_LOCATION, {
    fetchPolicy: "no-cache",
  });

  const [getUserDisplayName, { data: userData }] = useLazyQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [SocialLogin, { data: socialLoginResponse }] =
    useMutation<LoginResponse>(SOCIAL_LOGIN);

  const [availablePath, { data: availAblePartnerTrack }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const { syncTimezone } = useUserSettings();
  const { Segment } = useSegment();
  const client = useApolloClient();
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );
  const [
    socialRegister,
    { data: SocialResponse, error: socialLoginError },
  ]: any = useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);
  const [charactertistic] = useMutation(Create_User_Characteristic);
  const [userAddress, { data: userAddressData }] = useLazyQuery(
    GET_USER_ADDRESS,
    {
      fetchPolicy: "network-only",
    }
  );

  useEffect(() => {
    global.onBoardingNotification = true;
    global.onBoardingFlow = true;
  }, []);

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
    } else if (socialLoginError?.toString() === "Error: ACCOUNT_EXISTS") {
      callLoginMutaion();
    } else {
      reloadingFalse();
    }
  }, [socialLoginError]);

  useEffect(() => {
    (async () => {
      let userID = await storageService.getUserId();
      if (userID) {
        setUserId(userID);
      }
    })();
  }, [socialLoginResponse]);

  useEffect(() => {
    (async () => {
      let selectedLanguage: any = await AsyncStorage.getItem("Language");
      setDefaultLanguage(selectedLanguage);
    })();
  }, []);

  useEffect(() => {
    if (availAblePartnerTrack) {
      LogRocket.identify(userData?.getCurrentUser?.id, {
        name: userData?.getCurrentUser?.userSetting?.firstName,
        email: email,
      });
      if (availAblePartnerTrack?.tracks?.totalCount > 0) {
        setPartnerTrackAvaiable(true);
        setLoading(false);
      } else {
        setPartnerTrackAvaiable(false);
        setLoading(false);
      }
      navigation.reset({
        index: 0,
        routes: [{ name: "Root" }],
      });
      reloadingFalse();
    }
  }, [availAblePartnerTrack]);

  useEffect(() => {
    if (locationError) {
    }
    if (locationData && !locationLoading) {
      setUserSavedLocationWithBound(locationData);
    }
    if (locationData && !locationLoading && userData) {
      (async () => {
        await AsyncStorage.setItem("ADDRESS", "true");
      })();
      setUserSavedLocationWithBound(locationData);
      analytics?.getPeople()?.set({
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        $email: email,
        date: new Date().toDateString(),
      });
      Segment?.cio?.identify(userData?.getCurrentUser?.id, {
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        email: email,
      });
      availablePath({
        variables: {
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
      reloadingFalse();
    }
  }, [locationError, locationData, locationLoading, userData]);

  useEffect(() => {
    (async () => {
      let loginResponse: any = SocialResponse;
      if (loginResponse && !SocialResponse?.socialSignon?.result?.isNewUser) {
        if (!loginResponse?.loginSocial?.apiToken && socialLoginResponse) {
          setLoading(false);
          alert("Error" + " Invalid email or password");
          return;
        } else if (!loginResponse?.socialSignon?.result?.apitoken) {
          setLoading(false);
          alert("Error" + " Invalid email or password");
          return;
        }
        const { userId, accessToken } =
          loginResponse?.login?.apiToken ||
          loginResponse?.loginSocial?.apiToken ||
          loginResponse?.socialSignon?.result?.apitoken;
        analytics.identify(userId);
        analytics.alias("create_alias", userId);
        await storageService.setAccessToken(accessToken);
        await storageService.setUserId(userId);
        await AsyncStorage.setItem("USER_EMAIL", email);

        syncTimezone();

        const localStoreLanguage = await AsyncStorage.getItem("Language");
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

        if (socialLoginPlatform) {
          analyticsService.setCioUserProfile(userId, {
            language_code: localStoreLanguage ?? "",
            first_name: firstName,
            last_name: lastName,
            email: email,
          });
          analyticsService.setMxpanelUserId(userId, {
            userProperties: {
              language_code: localStoreLanguage ?? "",
              email,
              firstName,
              lastName,
            },
          });

          analyticsService.track({
            event: "signed_in_successfully",
            eventProperties: {
              authentication_source: socialLoginPlatform,
            },
            userId,
          });
        }
        await getUserDisplayName();
      }
    })();
  }, [socialLoginResponse, SocialResponse]);

  const callLoginMutaion = () => {
    if (socialLoginPlatform === "Google") {
      SocialLogin({
        variables: {
          email: socialPlatformData?.email || "",
          socialType: "GOOGLE",
          socialid: socialPlatformData?.id,
        },
      });
    } else {
      SocialLogin({
        variables: {
          email: socialPlatformData?.email || email,
          socialType: "FACEBOOK",
          socialid: socialPlatformData?.userID || socialPlatformData?.id,
        },
      });
    }
  };

  const reloadingFalse = () => {
    setGoogleLoading(false);
    setFaceBookLoading(false);
    setLoading(false);
  };

  const handleNext = () => {
    signUpEvent("sign_up_with_clicked", "Email");
    navigation.navigate("SignUp", {
      data: {
        data,
      },
    });
  };

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      let userInfo = await GoogleSignin.signIn();
      setSocialPlatformData(userInfo?.user);
      setFirstName(userInfo?.user?.givenName || "");
      setLastName(userInfo?.user?.familyName || "");
      setEmail(userInfo?.user?.email || "");

      socialRegister({
        variables: {
          email: userInfo?.user?.email,
          socialid: userInfo?.user?.id,
          socialType: "GOOGLE",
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
        .catch((error: any) => {
          reloadingFalse();
        });
    } catch (error: any) {
      reloadingFalse();
    }
  };

  useEffect(() => {
    (async () => {
      if (SocialResponse) {
        let response = SocialResponse;
        let userID =
          response?.socialSignon?.result?.apitoken?.userId ||
          response?.registerSocial?.apiToken?.userId;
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
  }, [SocialResponse]);

  useEffect(() => {
    if (userEmailResponse && userAddressData) {
      let response = SocialResponse;
      if (firstName !== "" && lastName !== "" && email) {
        successCallFun(response, email, firstName, lastName);
      } else {
        let first_name =
          userEmailResponse?.getCurrentUser?.userSetting?.firstName ||
          firstName;
        let last_name =
          userEmailResponse?.getCurrentUser?.userSetting?.lastName || lastName;
        successCallFun(
          response,
          userEmailResponse?.user?.emailsByOwnerId?.nodes[0]?.email,
          first_name,
          last_name
        );
      }
    }
  }, [userEmailResponse, userAddressData]);

  const signUpSuccess = (
    response: any,
    userEmail: any,
    firstName: any,
    lastName: any
  ) => {
    if (signUpSuccessCalled) {
      return; // Exit the function if it has already been called
    }
    setSignUpSuccessCalled(true);
    (async () => {
      if (response) {
        const { userId, accessToken } =
          response?.socialSignon?.result?.apitoken ||
          response?.registerSocial?.apiToken;
        setUserID(userId);
        setUserEmail(userEmail);
        await storageService.setAccessToken(accessToken);
        await storageService.setUserId(userId);
        await AsyncStorage.setItem("USER_EMAIL", userEmail);
        let climate_interset: any =
        await storageService.getClimateInterest();
        climate_interset = JSON.parse(climate_interset);
        syncTimezone();
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        if (!userEmailResponse?.getCurrentUser?.userSetting) {
          if (response?.socialSignon?.result?.isNewUser || !socialLoginError) {
            const localStoreLanguage = await AsyncStorage.getItem("Language");

            analyticsService.setCioUserProfile(userId, {
              language_code: localStoreLanguage ?? "",
              first_name: firstName,
              last_name: lastName,
              email: email,
            });
            analyticsService.setMxpanelUserId(userId, {
              language_code: localStoreLanguage ?? "",
              first_name: firstName,
              last_name: lastName,
              $email: email,
            });
            analyticsService.track({
              event: "onboarding_account_created",
              eventProperties: {
                authentication_source: socialLoginPlatform,
              },
              userId,
            });

            callBranchWithoutVariable("onboarding_account_created");
            const eventName = "af_complete_registration";
            const eventValues = { af_registration_method: socialLoginPlatform };
            AppsFlyer(eventName, eventValues);
            const displayName = `${firstName} ${lastName
              ?.charAt(0)
              ?.toUpperCase()}`;
            let location = data?.location;
            let neighborhood = data?.neighbourhood_name;
            let typeId = locationTypeData?.find(
              (locationType: any) => locationType?.name === "home"
            );
            await createUserSettings({
              variables: {
                userId,
                displayName: displayName || "",
                firstName: firstName || "",
                lastName: lastName || "",
                location: {
                  type: "Point",
                  coordinates: [location?.lat, location?.lng],
                },
                neighborhood: neighborhood || "",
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
              await charactertistic({
                variables: {
                  userId: userId,
                  climateInterest: climate_interset,
                },
              });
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
              await getUserLocation({ variables: { userId } }).then(() => {});
              await getUserDisplayName();

              await AsyncStorage.setItem(
                "ID",
                res?.data?.createUserSetting?.userSetting?.id
              );
              await AsyncStorage.setItem("ADDRESS", "false");
              LogRocket.identify(userData?.getCurrentUser?.id, {
                name: userData?.getCurrentUser?.userSetting?.firstName,
                email: email,
              });
              navigation.reset({
                index: 0,
                routes: [{ name: "Root" }],
              });
            });
          }
        } else {
          LogRocket.identify(userData?.getCurrentUser?.id, {
            name: userData?.getCurrentUser?.userSetting?.firstName,
            email: email,
          });
          await Updatecharactertistic({
            variables: {
              id: userData?.getCurrentUser?.userSetting?.user?.userCharacteristic?.id,
              climateInterest: climate_interset,
            },
          });
          await AsyncStorage.setItem("ADDRESS", "false");
          navigation.reset({
            index: 0,
            routes: [{ name: "Root" }],
          });
        }
      }
    })();
    setLoading(false);
  };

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

  const appleLogin = async () => {
    let neighborhood = data?.neighbourhood_name;
    let credential: any;
    try {
      signUpEvent("sign_up_with_clicked", "Apple");
      setSocialLoginPlatform("Apple");
      setLoading(true);
      credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      setSocialPlatformData(credential);
      setFirstName(credential?.fullName?.givenName || "");
      setLastName(credential?.fullName?.familyName || "");
      setEmail(credential?.email || "");
      socialRegister({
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
        .catch((error: any) => {
          if (!credential?.email && credential) {
            navigation.navigate("GetEmailScreen", {
              locationData,
              Social_SignUp_Data: credential,
              data: {
                neighborhood_name: neighborhood,
              },
            });
            setLoading(false);
          }
        });
    } catch (e: any) {
      if (!credential?.email && credential) {
        navigation.navigate("GetEmailScreen", {
          locationData,
          Social_SignUp_Data: credential,
          data: {
            neighborhood_name: neighborhood,
          },
        });
      }
      setLoading(false);
    }
  };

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
          if (SocialResponse?.socialSignon?.result?.isNewUser) {
            actionItemAnalytics(ParamsList, userId, userEmail, Segment);
          }
        }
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

  useEffect(() => {
    if (faceBookLoginSuccess) {
      (async () => {
        let User: any;
        try {
          if (Platform.OS === "android") {
            let token = await AccessToken.getCurrentAccessToken();
            const response = await fetch(
              "https://graph.facebook.com/v2.5/me?fields=id,email,name,first_name,last_name,friends&access_token=" +
                token?.accessToken
            );
            const JSON = await response.json();
            User = JSON;
          }
          await Profile.getCurrentProfile().then(function (currentProfile) {
            if (currentProfile) {
              setFirstName(currentProfile?.firstName || User?.first_name);
              setLastName(currentProfile?.lastName || User?.last_name);
              setEmail(currentProfile?.email || User?.email);
              setSocialPlatformData(currentProfile || User);
              socialRegister({
                variables: {
                  email: currentProfile?.email || User?.email,
                  socialid: currentProfile?.userID || User?.id,
                  socialType: "FACEBOOK",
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
                .catch((error: any) => {
                  reloadingFalse();
                });
              setFaceBookLoginSuccess(false);
            } else {
              setFaceBookLoading(false);
            }
          });
        } catch (e) {
          console.log(JSON.stringify(e));
        }
      })();
    }
  }, [faceBookLoginSuccess]);

  const facebookLogin = async () => {
    try {
      signUpEvent("sign_up_with_clicked", "Facebook");
      setSocialLoginPlatform("Facebook");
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
          console.log("Facebook Error", e);
        });
    } catch (e) {
      setFaceBookLoading(false);
      console.log("Error", e);
    }
  };

  const googleLogin = async () => {
    setGoogleLoading(true);
    signUpEvent("sign_up_with_clicked", "Google");
    setSocialLoginPlatform("Google");
    signIn();
  };

  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
  };

  return (
    <View style={styles.LaSignupMainSocial}>
      <View style={styles.header_social_signup}>
        <View style={userIntrestStyle.back_button_view}>
          <TouchableOpacity
            style={styles.back_icon}
            onPress={() => navigation.goBack()}
          >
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
      <TitleText style={styles.main_view}>
        {LanguageTranslation("CREATE_ACCOUNT_HEADER", language) ||
          "Almost there!"}
      </TitleText>
      <TitleText style={[styles.headerTextSignUp, { textTransform: "none" }]}>
        {LanguageTranslation("CREATE_ACCOUNT_SUBHEADER", language) ||
          "Create an account to take action, see your impact, and earn rewards."}
      </TitleText>
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/Biodiversity.png")}
          style={{ height: 70, width: 70 }}
        />
      </View>
      {googleLoading ? (
        <CustomeLoadingButton
          indicatorColor={Colors.primaryGround900}
          containerStyle={styles.buttonSocialLoginStyleSignUp}
        />
      ) : (
        <ButtonSocialLogin
          style={styles.buttonSocialLoginStyleSignUp}
          type="primary"
          SocialSvg={GoogleSvg}
          labelStyle={styles.buttonTextSocial}
          label={LanguageTranslation("SIGN_UP_CONTINUE_GOOGLE", language)}
          onPress={googleLogin}
          disabled={false}
        />
      )}
      {faceBookLoading ? (
        <CustomeLoadingButton
          indicatorColor={Colors.primaryGround900}
          containerStyle={styles.buttonSocialLoginStyleSignUp}
        />
      ) : (
        <ButtonSocialLogin
          style={styles.buttonSocialLoginStyleSignUp}
          type="primary"
          SocialSvg={FacebookSvg}
          labelStyle={styles.buttonTextSocial}
          label={LanguageTranslation("SIGN_UP_CONTINUE_FACEBOOK", language)}
          onPress={facebookLogin}
          disabled={false}
        />
      )}
      {Platform.OS === "ios" ? (
        <>
          {loading ? (
            <CustomeLoadingButton
              indicatorColor={Colors.primaryGround900}
              containerStyle={styles.buttonSocialLoginStyleSignUp}
            />
          ) : (
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyleSignUp}
              type="primary"
              SocialSvg={AppleSvg}
              labelStyle={styles.buttonTextSocialApple}
              label={LanguageTranslation("SIGN_UP_CONTINUE_APPLE", language)}
              onPress={appleLogin}
              disabled={false}
            />
          )}
        </>
      ) : null}
      <View style={styles.container}>
        <View style={styles.line} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.line} />
      </View>
      <ButtonSocialLogin
        style={styles.buttonSocialLoginStyleSignUp}
        type="primary"
        SocialSvg={SignUp}
        labelStyle={[styles.buttonTextSocialApple, { paddingLeft: 15 }]}
        label={LanguageTranslation("SIGN_UP_WITH_EMAIL", language)}
        onPress={handleNext}
      />
      <View style={{ marginTop: 10 }}>
        {Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
          "https://api.stage.dbe.la/graphql" ||
        Constants?.manifest?.extra?.API_URL ===
          "https://api.stage.dbe.la/graphql" ? (
          <Text style={styles.titleText}>
            Stage-DB Sprint39 {new Date().toDateString()}
          </Text>
        ) : null}
      </View>
      <View style={styles.termsCondition_view}>
        <View style={styles.termsCondition_sub_view}>
          <Text style={styles.LaSignupTermText1}>
            {LanguageTranslation("SIGN_UP_TERMS_PREFIX", language)}
          </Text>
          <TouchableOpacity onPress={handleTermsPress}>
            <Text
              style={[
                styles.LaSignupTermText1,
                { textDecorationLine: "underline" },
              ]}
            >
              {" "}
              {LanguageTranslation("email_password_terms", language)}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignUpSocialScreen;
