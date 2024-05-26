import { Platform, SafeAreaView, StatusBar } from "react-native";
import ChooseAuthentication from "./components/ChooseAuthentication";
import { useEffect, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import { storageService } from "services/storage";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  LanguageData,
  LocationTypeData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserSavedLocationWithBound,
  compostTrackData,
  partnerTrackAvaiable,
} from "services/state";
import { useUserSettings } from "context/UserProvider";
import { EsTermsURI, termsURI } from "services/links";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import {
  CREATE_MEMBERSHIP_MUTATION,
  CREATE_USER_LOCATION,
  GET_ORGANIZATION,
} from "modules/Actions";
import { useLinkTo } from "@react-navigation/native";
import LogRocket from "@logrocket/react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { analytics, analyticsService } from "services/analytics";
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
} from "modules/Auth";
import {
  AVAILABLE_PATH,
  GET_USER_EMAIL,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_LOCATION,
} from "modules/Program";
import * as AppleAuthentication from "expo-apple-authentication";
import { AppsFlyer } from "constants/AppsFlyer";
import extractPathFromURL from "@react-navigation/native/src/extractPathFromURL";
import * as LinkingExpo from "expo-linking";
import { callBranchWithoutVariable } from "utils/Branch";
import {
  AccessToken,
  AppEventsLogger,
  LoginManager,
  Profile,
} from "react-native-fbsdk-next";
import { LanguageTranslation } from "utils/LanguageData";
import ActivityLoader from "components/ActivityLoader";
import Config from "react-native-config";

interface Props {
  navigation: any;
  route: any;
}

const ChooseAuthenticationScreen = ({ navigation, route }: Props) => {
  GoogleSignin.configure({
    webClientId: Config.GOOGLE_CLIENT_ID,
  });

  const data = route?.params?.data;
  const language = useRecoilValue(LanguageData);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);

  const [socialLoginPlatform, setSocialLoginPlatform] = useState("");
  const [socialPlatformData, setSocialPlatformData] = useState<any>(null);
  const [faceBookLoginSuccess, setFaceBookLoginSuccess] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const [defaultLanguage, setDefaultLanguage] = useState();
  const locationTypeData = useRecoilValue(LocationTypeData);
  const [signUpSuccessCalled, setSignUpSuccessCalled] = useState(false);
  const setUserIdRecoil = useSetRecoilState(LoggedInUserId);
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
  const client = useApolloClient();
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

  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );
  const { syncTimezone } = useUserSettings();
  const linkTo = useLinkTo();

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
        setUserIdRecoil(userID);
        setUserId(userID);
      }
    })();
  }, [socialLoginResponse]);

  useEffect(() => {
    (async () => {
      let selectedLanguage: any = await storageService.getLanguage();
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
      getCompostTrackFun(userData?.getCurrentUser?.id);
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
        if (socialLoginResponse) {
          getCompostTrackFun(userId);
        }
        analytics.identify(userId);
        analytics.alias("create_alias", userId);
        await storageService.setAccessToken(accessToken);
        await storageService.setUserId(userId);
        await AsyncStorage.setItem("USER_EMAIL", email);

        syncTimezone();

        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        client.writeQuery({
          query: IS_LOGGED_IN,
          data: {
            isLoggedIn: await storageService.getAccessToken(),
          },
        });
        setUserId(userId);
        setUserIdRecoil(userId);
        setUserEmail(email);
        await getUserDisplayName();
      }
      if (
        loginResponse &&
        SocialResponse?.socialSignon?.result?.isNewUser === true
      ) {
        const { userId } =
          loginResponse?.login?.apiToken ||
          loginResponse?.loginSocial?.apiToken ||
          loginResponse?.socialSignon?.result?.apitoken;

        const localStoreLanguage = await AsyncStorage.getItem("Language");

        analyticsService.setCioUserProfile(userId, {
          language_code: localStoreLanguage ?? "",
          first_name: firstName,
          last_name: lastName,
          email: email,
        });

        analyticsService.setMixpanelUserId(userId);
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
            authentication_source: socialLoginPlatform,
          },
          userId,
        });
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
    setAppleLoading(false);
  };

  const handleNext = () => {
    navigation.navigate("EmailSignup", {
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
          setAsyncIds(response);
        })
        .catch(() => {
          reloadingFalse();
        });
    } catch (error: any) {
      reloadingFalse();
    }
  };

  const setAsyncIds = async (response: any) => {
    await storageService.setAccessToken(
      response?.data?.socialSignon?.result?.apitoken?.accessToken
    );
    await storageService.setUserId(
      response?.data?.socialSignon?.result?.apitoken?.userId
    );

    syncTimezone();
  };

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
      if (SocialResponse) {
        let response = SocialResponse;
        let userID =
          response?.socialSignon?.result?.apitoken?.userId ||
          response?.registerSocial?.apiToken?.userId;
        if (socialLoginResponse) {
          getCompostTrackFun(userID);
        }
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
                navigation.reset({
                  index: 0,
                  routes: [{ name: "BottomNavigation" }],
                });
              } else {
                const pathWithSlash = path.startsWith("/") ? path : "/" + path;
                linkTo(pathWithSlash);
              }
            } else {
              navigation.reset({
                index: 0,
                routes: [{ name: "BottomNavigation" }],
              });
            }
          } else {
            navigation.reset({
              index: 0,
              routes: [{ name: "BottomNavigation" }],
            });
          }
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: "BottomNavigation" }],
          });
        }
      }
      reloadingFalse();
    })();
  }, [compostTrack]);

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
            callBranchWithoutVariable("onboarding_account_created");
            const eventName = "af_onboarding_account_created";
            const eventValues = { authentication_source: socialLoginPlatform };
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
              analyticsService.setMixpanelUserId(userId);
              analyticsService.setCioUserProfile(userId, {
                first_name: firstName,
                last_name: lastName,
                email: email,
              });
              let climate_interset: any =
                await storageService.getClimateInterest();
              climate_interset = JSON.parse(climate_interset);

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
            });
          } else {
            getCompostTrackFun(userId);
          }
        } else {
          getCompostTrackFun(userId);
        }
      }
    })();
    setLoading(false);
  };

  const appleLogin = async () => {
    let neighborhood = data?.neighbourhood_name;
    let credential: any;
    try {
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
          setAsyncIds(response);
        })
        .catch(() => {
          if (!credential?.email && credential) {
            navigation.navigate("GetEmailScreen", {
              compsotMVP: true,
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
          compsotMVP: true,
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
      if (ParamsList?.orgId) {
        createMembership({
          variables: {
            actorId: userId,
            entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
          },
          refetchQueries: [GET_ORGANIZATION],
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
              "https://graph.facebook.com/me?fields=id,email,name,first_name,last_name,friends&access_token=" +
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
                  setAsyncIds(response);
                })
                .catch(() => {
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
      setSocialLoginPlatform("Facebook");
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
        setFaceBookLoading(false);
        console.log("Facebook Error", e);
      }
    } catch (e) {
      setFaceBookLoading(false);
      console.log("Error", e);
    }
  };

  const googleLogin = async () => {
    setGoogleLoading(true);
    setSocialLoginPlatform("Google");
    await signIn();
  };

  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
  };

  const handleSignIn = () => {
    navigation.navigate("EmailAuthentication");
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
      }}
    >
      <ChooseAuthentication
        appleLoginText={LanguageTranslation(
          "CREATE_AN_ACCOUNT_APPLE",
          language
        )}
        emailLoginText={LanguageTranslation(
          "CREATE_AN_ACCOUNT_EMAIL",
          language
        )}
        facebookLoginText={
          LanguageTranslation("CREATE_AN_ACCOUNT_FACEBOOK", language) ||
          "Login With Facebook"
        }
        googleLoginText={LanguageTranslation(
          "CREATE_AN_ACCOUNT_GOOGLE",
          language
        )}
        haveAccountText="Have an account?"
        signInLinkText="Sign In"
        termsLinkText="Terms of Service"
        termsText="By continuing, you choose to accept our"
        titleText={LanguageTranslation("CREATE_AN_ACCOUNT_HEADER", language)}
        onSelectAppleLogin={appleLogin}
        onSelectEmailLogin={handleNext}
        onSelectFacebookLogin={facebookLogin}
        onSelectGoogleLogin={googleLogin}
        onSignInLinkPress={handleSignIn}
        onTermsLinkPress={handleTermsPress}
        appleLoading={appleLoading}
        googleLoading={googleLoading}
        facebookLoading={faceBookLoading}
      />
      {loading && <ActivityLoader />}
    </SafeAreaView>
  );
};

export default ChooseAuthenticationScreen;
