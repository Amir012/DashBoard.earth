import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  Platform,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import LogRocket from "@logrocket/react-native";
import Colors from "constants/Colors";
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
import { styles } from "./styles";
import ButtonSocialLogin from "components/ButtonSocialLogin";
import AppleSvg from "assets/svg/apple.svg";
import GoogleSvg from "assets/svg/google.svg";
import FacebookSvg from "assets/svg/facebook.svg";
import SignUp from "assets/svg/SignUp_2.svg";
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
} from "modules/Auth";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import {
  CREATE_MEMBERSHIP_MUTATION,
  CREATE_USER_LOCATION,
  GET_ORGANIZATION,
} from "modules/Actions";
import { ACCESS_TOKEN } from "services/storage";
import CustomeLoadingButton from "components/CustomeLoadingButton";
import {
  ADD_USER_TO_PROGRAM,
  AVAILABLE_PATH,
  GET_USER_EMAIL,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_JOINED_TRACKS,
  GET_USER_LOCATION,
} from "modules/Program";

import { GoogleSignin } from "@react-native-google-signin/google-signin";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../assets/svg/ProgressBarBeta_5.svg";
import {
  AccessToken,
  Profile,
  LoginManager,
  AppEventsLogger,
} from "react-native-fbsdk-next";
import { EsTermsURI, termsURI } from "services/links";
import { callBranchWithoutVariable } from "../Auth/component/BranchEvent";
import { AppsFlyer } from "constants/AppsFlyer";
import { analyticsService } from "services/analytics";
interface Props {
  navigation: any;
  route: any;
}
const BetaSocialSignUp: React.FC<Props> = ({ navigation, route }) => {
  GoogleSignin.configure({
    webClientId:
      "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  });

  const data = route?.params?.data;
  const language = useRecoilValue(LanguageData);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");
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
  const setUserIdRecoil = useSetRecoilState(LoggedInUserId);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);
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
      let userID = await AsyncStorage.getItem("USER_ID");
      if (userID) {
        setUserIdRecoil(userID);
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
        if (socialLoginResponse) {
          getCompostTrackFun(userId);
        }
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem("USER_ID", userId);
        await AsyncStorage.setItem("USER_EMAIL", email);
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
        setUserIdRecoil(userId);
        setUserEmail(email);
        await getUserDisplayName();
      }
      setGoogleLoading(false);
      setFaceBookLoading(false);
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

  const reloadingFalse = () => {
    setGoogleLoading(false);
    setFaceBookLoading(false);
    setLoading(false);
  };

  const handleNext = () => {
    navigation.navigate("SignUpBeta", {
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
          getCompostTrackFun(
            response?.data?.socialSignon?.result?.apitoken?.userId
          );

          const localStoreLanguage = await AsyncStorage.getItem(
            "Language"
          );

          analyticsService.setUser({
            userId: userId,
            email: email,
            firstName,
            lastName,
          });

          analyticsService.track({
            event: "onboarding_account_created",
            eventProperties: {
              authentication_source: socialLoginPlatform,
            },
            userProperties: {
              language_code: localStoreLanguage ?? "",
              email: userInfo?.user?.email,
              firstName: firstName,
              lastName: lastName,
          }});
        })
        .catch((error: any) => {
          reloadingFalse();
        });
    } catch (error: any) {
      reloadingFalse();
    }
  };

  const setAsyncIds = async (response: any) => {
    await AsyncStorage.setItem(
      ACCESS_TOKEN,
      response?.data?.socialSignon?.result?.apitoken?.accessToken
    );
    await AsyncStorage.setItem(
      "USER_ID",
      response?.data?.socialSignon?.result?.apitoken?.userId
    );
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
    if (compostTrack?.tracks?.nodes?.length > 0) {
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

  useEffect(() => {
    if (userEmailResponse && userAddressData) {
      let response = SocialResponse;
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
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem("USER_ID", userId);
        await AsyncStorage.setItem("USER_EMAIL", userEmail);
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        if (!userEmailResponse?.getCurrentUser?.userSetting) {
          if (response?.socialSignon?.result?.isNewUser || !socialLoginError) {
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
              let climate_interset: any = await AsyncStorage.getItem(
                "climiate_interest"
              );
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
              await AsyncStorage.setItem(
                "ID",
                res?.data?.createUserSetting?.userSetting?.id
              );
            });
          }
        }
      }
    })();
    setLoading(false);
    setGoogleLoading(false);
    setFaceBookLoading(false);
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
          getCompostTrackFun(
            response?.data?.socialSignon?.result?.apitoken?.userId
          );
          
          const localStoreLanguage = await AsyncStorage.getItem(
            "Language"
          );
          
          analyticsService.setUser({
            userId: userId,
            email: email,
            firstName,
            lastName,
          });

          analyticsService.track({
            event: "onboarding_account_created",
            eventProperties: {
              authentication_source: socialLoginPlatform,
            },
            userProperties: {
              language_code: localStoreLanguage ?? "",
              email: credential?.email,
              firstName: firstName,
              lastName: lastName,
            },
            userId,
          });
        })
        .catch((error: any) => {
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
                  setAsyncIds(response);
                  getCompostTrackFun(
                    response?.data?.socialSignon?.result?.apitoken?.userId
                  );
                  const localStoreLanguage = await AsyncStorage.getItem(
                    "Language"
                  );

                  analyticsService.track({
                    event: "onboarding_account_created",
                    properties: {
                      distinct_id: userId,
                      language_code: localStoreLanguage ?? "",
                      email: currentProfile?.email,
                      authentication_source: socialLoginPlatform,
                      firstName: firstName,
                      lastName: lastName,
                    },
                    userId,
                  });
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
    setSocialLoginPlatform("Google");
    signIn();
  };

  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView>
        <View
          style={{
            marginTop: "10%",
            flexDirection: "row",
            paddingHorizontal: 20,
          }}
        >
          <View>
            <TouchableOpacity
              style={styles.back_button_touch}
              onPress={() => navigation.goBack()}
            >
              <BackIcon />
            </TouchableOpacity>
          </View>
          <View style={styles.progrssBar}>
            <ProgressBar width={"94%"} />
          </View>
        </View>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/SignUp.gif")}
            resizeMode={"contain"}
            style={{ height: 184, width: 184 }}
          />
        </View>
        <Text style={styles.SignUp_Heading}>
          {LanguageTranslation("CREATE_AN_ACCOUNT_HEADER", language) ||
            "Create an account to see your impact an earn rewards"}
        </Text>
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
            gradient={true}
            labelStyle={styles.buttonTextSocial}
            label={LanguageTranslation("CREATE_AN_ACCOUNT_GOOGLE", language)}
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
            gradient={true}
            labelStyle={styles.buttonTextSocial}
            label={
              LanguageTranslation("CREATE_AN_ACCOUNT_FACEBOOK", language) ||
              "Login With Facebook"
            }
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
                gradient={true}
                SocialSvg={AppleSvg}
                labelStyle={styles.buttonTextSocialApple}
                label={LanguageTranslation("CREATE_AN_ACCOUNT_APPLE", language)}
                onPress={appleLogin}
                disabled={false}
              />
            )}
          </>
        ) : null}

        <ButtonSocialLogin
          style={styles.buttonSocialLoginStyleSignUp}
          type="primary"
          SocialSvg={SignUp}
          gradient={true}
          labelStyle={[styles.buttonTextSocial]}
          label={LanguageTranslation("CREATE_AN_ACCOUNT_EMAIL", language)}
          onPress={handleNext}
        />
        <View style={styles.notLaflow}>
          <Text style={styles.Login}>
            {LanguageTranslation("ENTRY_ALREADY_HAVE_AN_ACCOUNT", language)}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate("CompostSignInScreen")}>
            <Text style={[styles.Login, { textDecorationLine: "underline" }]}>
              {LanguageTranslation("ENTRY_LOG_IN", language) || "Login"}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.termsCondition_view}>
          <View style={styles.termsCondition_sub_view}>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.LaSignupTermText1}>
                {LanguageTranslation(
                  "CREATE_AN_ACCOUNT_AGREE_TO_TERMS",
                  language
                )}
              </Text>
              <TouchableOpacity onPress={handleTermsPress}>
                <Text
                  style={[
                    styles.LaSignupTermText1,
                    { textDecorationLine: "underline" },
                  ]}
                >
                  {" "}
                  {LanguageTranslation(
                    "Create_an_account_Terms_of_Use",
                    language
                  )}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BetaSocialSignUp;
