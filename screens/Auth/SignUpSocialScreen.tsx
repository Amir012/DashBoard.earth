import React, { useEffect, useState } from "react";
import { ScrollView, Text, View, Platform, Image } from "react-native";
import Header from "components/Header";
import Colors from "constants/Colors";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { styles } from "./styles";
import ButtonSocialLogin from "components/ButtonSocialLogin";
import TitleText from "components/TitleText";
import AppleSvg from "assets/svg/apple.svg";
import GoogleSvg from "assets/svg/google.svg";
import FacebookSvg from "assets/svg/facebook.svg";
import * as AppleAuthentication from "expo-apple-authentication";
import RegularText from "components/RegularText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CREATE_USER_SETTINGS_AND_PROFILE,
  GET_USER_ADDRESS,
  LoginResponse,
  SEND_EMAIL_VERIFICATION,
  SOCIAL_LOGIN_NEW,
  SOCIAL_REGISTER,
  USER_ID,
} from "modules/Auth";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { CREATE_MEMBERSHIP_MUTATION, GET_ORGANIZATION } from "modules/Actions";
import { ACCESS_TOKEN } from "services/storage";
import CustomeLoadingButton from "components/CustomeLoadingButton";
import { GET_USER_EMAIL } from "modules/Program";

import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { AccessToken, Profile, LoginManager } from "react-native-fbsdk-next";

interface Props {
  navigation: any;
  route: any;
}

const SignUpSocialScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [loading, setLoading] = useState(false);
  const [socialLoginPlatform, setSocialLoginPlatform] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [faceBookLoginSuccess, setFaceBookLoginSuccess] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [getUserEmail, { data: userEmail, error: userEmailError }] =
    useLazyQuery(GET_USER_EMAIL, {
      fetchPolicy: "no-cache",
    });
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

  const [
    socialRegisterNew,
    { data: SocialResponseNew, error: socialLoginErrorNew },
  ]: any = useMutation(SOCIAL_REGISTER);

  const [userAddress, { data: userAddressData, error: userAddressError }] =
    useLazyQuery(GET_USER_ADDRESS, {
      fetchPolicy: "network-only",
    });

  useEffect(() => {
    if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_GOOGLE"
    ) {
      alert(
        "You already registered with Other Social Platform, With the same email"
      );
      reloadingFalse();
      navigation.replace("SignIn");
    } else if (
      socialLoginErrorNew?.toString() ===
        "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_GOOGLE" ||
      socialLoginErrorNew?.toString() === "Error: ACCOUNT_EXISTS"
    ) {
      alert(
        "You already registered with Other Social Platform, With the same email"
      );
      reloadingFalse();
      navigation.replace("SignIn");
    }
  }, [socialLoginError, socialLoginErrorNew]);

  const reloadingFalse = () => {
    setGoogleLoading(false);
    setFaceBookLoading(false);
    setLoading(false);
  };

  const [sendEmail] = useMutation<unknown>(SEND_EMAIL_VERIFICATION);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);

  const handleNext = () => {
    signUpEvent("clicked sign up with Email", "Email");
    navigation.navigate("SignUp");
  };

  GoogleSignin.configure({
    webClientId:
      "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  });

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (!userInfo?.user?.email) {
        navigation.navigate("GetEmailScreen", { Social_SignUp_Data: userInfo });
        reloadingFalse();
        return;
      }
      setFirstName(userInfo?.user?.givenName || "");
      setLastName(userInfo?.user?.familyName || "");
      setEmail(userInfo?.user?.email || "");
      socialRegisterNew({
        variables: {
          email: userInfo?.user?.email,
          socialid: userInfo?.user?.id,
          socialtype: "GOOGLE",
        },
      })
        .then(async (response: any) => {
          await AsyncStorage.setItem(
            ACCESS_TOKEN,
            response?.data?.registerSocial?.apiToken?.accessToken
          );
          await AsyncStorage.setItem(
            "USER_ID",
            response?.data?.registerSocial?.apiToken?.userId
          );
        })
        .catch((error: any) => {
          reloadingFalse();
        });
    } catch (error: any) {
      if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
      } else {
        // some other error happened
      }
      console.log(error, " error ");
      reloadingFalse();
    }
  };

  useEffect(() => {
    (async () => {
      if (SocialResponse || SocialResponseNew) {
        console.log(SocialResponseNew, " SocialResponseNew");
        let response = SocialResponse || SocialResponseNew;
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
  }, [SocialResponse, SocialResponseNew]);

  useEffect(() => {
    if (userEmail && userAddressData) {
      let response = SocialResponse || SocialResponseNew;
      if (firstName !== "" && lastName !== "" && email) {
        successCallFun(response, email, firstName, lastName);
      } else {
        successCallFun(
          response,
          userEmail?.user?.emailsByOwnerId?.nodes[0]?.email,
          userEmail?.getCurrentUser?.userSetting?.firstName,
          userEmail?.getCurrentUser?.userSetting?.lastName
        );
      }
    }
  }, [userEmail, userAddressData, userAddressError, userEmailError]);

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
        Segment?.cio?.identify(userId, {
          first_name: firstName,
          last_name: lastName,
          email: userEmail,
        });
        setUserID(userId);
        setUserEmail(userEmail);
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem("USER_ID", userId);
        await AsyncStorage.setItem("USER_EMAIL", userEmail);
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        if (response?.socialSignon?.result?.isNewUser || !socialLoginErrorNew) {
          const displayName = `${firstName} ${lastName
            ?.charAt(0)
            ?.toUpperCase()}`;
          console.log(
            userId,
            displayName,
            firstName,
            lastName,
            " displayNamedisplayName"
          );
          await createUserSettings({
            variables: {
              userId,
              displayName: displayName || "",
              firstName: firstName || "",
              lastName: lastName || "",
            },
          }).then(async (res: any) => {
            analytics.identify(userId);
            analytics.alias("Create Alias", userId);
            analytics.getPeople().set({
              $first_name: firstName,
              $last_name: lastName,
              $email: userEmail,
              $date: new Date().toDateString(),
            });
            await AsyncStorage.setItem(
              "ID",
              res?.data?.createUserSetting?.userSetting?.id
            );
            navigation.navigate("WelcomeScreen", {
              Previous_Screen: "LAWin",
              userSettingId: res?.data?.createUserSetting?.userSetting?.id,
            });
          });
        } else {
          console.log(userAddressData);
          if (userAddressData?.user?.addressesByOwnerId?.nodes?.length <= 0) {
            navigation.navigate("WelcomeScreen", {
              Previous_Screen: "LAWin",
              userSettingId: null,
            });
          } else {
            navigation.replace("Root");
          }
        }
      }
    })();
    setLoading(false);
    setGoogleLoading(false);
    setFaceBookLoading(false);
  };

  const signUpEvent = (eventName: any, source: any) => {
    analytics.track(eventName, {
      "authentication source": source,
    });
    Segment?.cio?.trackAnonymous({
      name: eventName,
      data: {
        "authentication source": source,
      },
    });
  };

  const appleLogin = async () => {
    try {
      signUpEvent("clicked sign up with Apple", "Apple");
      setSocialLoginPlatform("Apple");
      setLoading(true);
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      if (!credential?.email) {
        setLoading(false);
        navigation.navigate("GetEmailScreen", {
          Social_SignUp_Data: credential,
        });
        return;
      }
      socialRegister({
        variables: {
          email: credential?.email || "",
          socialType: "APPLE",
          socialid: credential?.user,
        },
      }).then(async (response: any) => {
        await AsyncStorage.setItem(
          ACCESS_TOKEN,
          response?.data?.socialSignon?.result?.apitoken?.accessToken
        );
        await AsyncStorage.setItem(
          "USER_ID",
          response?.data?.socialSignon?.result?.apitoken?.userId
        );
      });
    } catch (e: any) {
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
      console.log(response, " responseresponseresponse");
      let userId =
        response?.socialSignon?.result?.apitoken?.userId ||
        response?.registerSocial?.apiToken?.userId;
      if (response) {
        console.log(
          userId,
          " response?.socialSignon?.result?.apitoken?.userId"
        );
        analytics.track("create alias", {
          distinct_id: userId,
        });
        Segment?.cio?.track(userId, {
          name: "create alias",
          data: {
            "Distinct ID": userId,
          },
        });
        analytics.track("onboarding - account creation", {
          distinct_id: userId,
          "authentication source": socialLoginPlatform,
        });
        Segment?.cio?.track(userId, {
          name: "onboarding - account creation",
          data: {
            "authentication source": socialLoginPlatform,
          },
        });
        Segment?.cio?.track(userId, {
          name: "onboarding - create account",
          data: {
            email: userEmail || "",
            "first name": firstName,
            "last name": lastName,
            "user Id": userId,
            date: new Date().toDateString(),
          },
        });
        const localStoreLanguage = await AsyncStorage.getItem("Language");
        if (localStoreLanguage) {
          Segment?.cio?.identify(userId, {
            "language code": localStoreLanguage,
            email: userEmail || "",
          });
        }
        sendEmail({ variables: { email: userEmail } });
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
      console.log(userEmail, firstName, lastName, " userEmailuserEmail");
      signUpSuccess(response, userEmail, firstName, lastName);
    })();
  };

  useEffect(() => {
    if (faceBookLoginSuccess) {
      (async () => {
        let EMAIL;
        if (Platform.OS === "android") {
          let token = await AccessToken.getCurrentAccessToken();
          const response = await fetch(
            "https://graph.facebook.com/v2.5/me?fields=id,email,name,friends&access_token=" +
              token?.accessToken
          );
          const { email } = await response.json();
          EMAIL = email;
          console.log("-----email----", EMAIL);
        }
        await Profile.getCurrentProfile().then(function (currentProfile) {
          if (currentProfile) {
            setFirstName(currentProfile?.firstName || "");
            setLastName(currentProfile?.lastName || "");
            setEmail(currentProfile?.email || "");
            socialRegisterNew({
              variables: {
                email: currentProfile?.email || EMAIL,
                socialid: currentProfile?.userID,
                socialtype: "FACEBOOK",
              },
            })
              .then(async (response: any) => {
                await AsyncStorage.setItem(
                  ACCESS_TOKEN,
                  response?.data?.registerSocial?.apiToken?.accessToken
                );
                await AsyncStorage.setItem(
                  "USER_ID",
                  response?.data?.registerSocial?.apiToken?.userId
                );
              })
              .catch((error: any) => {
                reloadingFalse();
              });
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
      signUpEvent("clicked sign up with Facebook", "Facebook");
      setSocialLoginPlatform("Facebook");
      setFaceBookLoading(true);
      await LoginManager.logInWithPermissions(["public_profile", "email"])
        .then(async (result: any) => {
          if (result.isCancelled) {
            setFaceBookLoading(false);
          }
          setFaceBookLoginSuccess(true);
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
    signUpEvent("clicked sign up with Google", "Google");
    setSocialLoginPlatform("Google");
    signIn();
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}>
      <ScrollView
        style={styles.LaSignupMainSocial}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <Header
          customBack={() => navigation.navigate("Onboarding1")}
          showBackButton
        />
        <TitleText
          style={{
            textTransform: "capitalize",
            alignSelf: "center",
            color: Colors.mainlyGreen,
          }}
        >
          {LanguageTranslation("SIGN_UP", language)}
        </TitleText>
        <TitleText style={[styles.headerTextSignUp, { textTransform: "none" }]}>
          {LanguageTranslation("SIGN_UP_CREATE_ACCOUNT", language)}
        </TitleText>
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
                containerStyle={{
                  marginTop: 20,
                  marginHorizontal: 25,
                  padding: 24,
                  backgroundColor: Colors.white,
                }}
              />
            ) : (
              <ButtonSocialLogin
                style={styles.buttonSocialLoginStyleSignUp}
                type="primary"
                SocialSvg={AppleSvg}
                labelStyle={styles.buttonTextSocial}
                label={LanguageTranslation("SIGN_UP_CONTINUE_APPLE", language)}
                onPress={appleLogin}
                disabled={false}
              />
            )}
          </>
        ) : null}
        <Text style={styles.orCenterText}>- or -</Text>

        <Button
          style={[styles.button, { marginHorizontal: 25 }]}
          type="primary"
          labelStyle={styles.buttonText}
          label={LanguageTranslation("SIGN_UP_WITH_EMAIL", language)}
          onPress={handleNext}
        />

        <View style={{ marginTop: 140, width: "100%" }}>
          <Image
            style={{ width: "100%", height: 270 }}
            resizeMode={"cover"}
            source={require("../../assets/images/signUpBG.png")}
          />
          <View style={{ position: "absolute", alignSelf: "center" }}>
            <RegularText
              style={[styles.LaSignupTermText, { marginHorizontal: 60 }]}
              numberOfLines={2}
            >
              {`${LanguageTranslation("email_password_terms", language)} `}
            </RegularText>
          </View>
          <RegularText
            onPress={() => navigation.replace("SignIn")}
            style={styles.alreadyAccount}
          >
            {LanguageTranslation("SIGN_UP_ALREADY_LOG_IN", language)}
          </RegularText>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignUpSocialScreen;
