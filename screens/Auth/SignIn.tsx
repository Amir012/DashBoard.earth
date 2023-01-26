// import React, { useCallback, useEffect, useRef, useState } from "react";
// import {
//   SafeAreaView,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
// import Header from "components/Header";
// import Colors from "constants/Colors";
// import Screen from "components/Screen";
// import Button from "components/Button";
// import Input from "components/Input";
// import { TextInput } from "react-native-paper";
// import {
//   LOGIN,
//   IS_LOGGED_IN,
//   USER_ID,
//   LoginResponse,
//   CURRENT_USER_DISPLAY_NAME,
//   SOCIAL_LOGIN_NEW,
// } from "modules/Auth";
// import { ACCESS_TOKEN } from "services/storage";
// import { analytics } from "services/analytics";
// import { useSegment } from "hooks/useSegment";
// import { isEmailValid } from "./helpers";
// import { LanguageTranslation } from "utils/LanguageData";
// import {
//   LanguageData,
//   LoggedInUserEmail,
//   LoggedInUserId,
//   UserSavedLocationWithBound,
// } from "services/state";
// import { useRecoilValue, useSetRecoilState } from "recoil";
// import LoadingButton from "components/LoadinButton";
// import { styles } from "./styles";
// import { GET_USER_LOCATION } from "modules/Program";
// import CustomForgotButton from "./component/CustomForgotButton";
// import * as Notifications from "expo-notifications";

// interface Props {
//   navigation: any;
// }

// const SignInScreen: React.FC<Props> = ({ navigation }) => {
//   const [PVisible, setPVisible] = useState(true);
//   const language = useRecoilValue(LanguageData);
//   const passwordRef = useRef<HTMLButtonElement>(null);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const setUserId = useSetRecoilState(LoggedInUserId);
//   const setUserEmail = useSetRecoilState(LoggedInUserEmail);
//   const setUserSavedLocationWithBound = useSetRecoilState(
//     UserSavedLocationWithBound
//   );
//   const [emailError, setEmailError] = useState<string | undefined>(undefined);
//   const { Segment } = useSegment();
//   const notFilled = password.length === 0 || email.length === 0;
//   const client = useApolloClient();
//   const [login, { data: loginResponse, error: errorLogin }] = useMutation<LoginResponse>(LOGIN);
//   const [socialLogin, { data: loginResponseSocial }] =
//     useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);

//   const handleNext = useCallback(async () => {
//     setLoading(true);
//     if (!isEmailValid(email)) {
//       setEmailError(
//         `${LanguageTranslation("email_incorrect_format", language)}`
//       );
//       return;
//     }
//     login({ variables: { email, password } });
//   }, [email, password]);

//   useEffect(() => {
//     if (emailError) setEmailError(undefined);
//   }, [email]);

//   const [getUserLocation, { data: locationData, loading: locationLoading }] =
//     useLazyQuery(GET_USER_LOCATION, {
//       fetchPolicy: "no-cache",
//     });

//   const [getUserDisplayName, { data: userData, loading: userDataLoading }] =
//     useLazyQuery(CURRENT_USER_DISPLAY_NAME, {
//       fetchPolicy: "no-cache",
//     });

//   useEffect(() => {
//     (async () => {
//       let userID = await AsyncStorage.getItem("USER_ID");
//       if (userID) {
//         setUserId(userID);
//       }
//     })();
//   }, [loginResponse]);

//   useEffect(() => {
//     if (locationData && !locationLoading && userData) {
//       setUserSavedLocationWithBound(locationData);
//       Segment?.cio?.identify(userData?.getCurrentUser?.id, {
//         first_name: userData?.getCurrentUser?.userSetting?.firstName,
//         last_name: userData?.getCurrentUser?.userSetting?.lastName,
//         email: email,
//       });
//       setLoading(false);
//       navigation.replace("Root");
//     }
//   }, [locationData, locationLoading, userData]);

//   useEffect(() => {
//     (async () => {
//       if (loginResponse) {
//         if (!loginResponse?.login?.apiToken) {
//           setLoading(false);
//           alert("Error" + " Invalid email or password");
//           return;
//         }
//         const { userId, accessToken } = loginResponse?.login?.apiToken;
//         await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
//         await AsyncStorage.setItem("USER_ID", userId);
//         await AsyncStorage.setItem("ADDRESS", "true");
//         await AsyncStorage.setItem("USER_EMAIL", email);
//         const localStoreLanguage = await AsyncStorage.getItem("Language");
//         if (localStoreLanguage) {
//           Segment?.cio?.identify(userId, {
//             "language code": localStoreLanguage,
//             email: email,
//           });
//         }
//         client.writeQuery({
//           query: USER_ID,
//           data: { getCurrentUserId: userId },
//         });
//         client.writeQuery({
//           query: IS_LOGGED_IN,
//           data: {
//             isLoggedIn: await AsyncStorage.getItem(ACCESS_TOKEN),
//           },
//         });
//         setUserId(userId);
//         setUserEmail(email);
//         let permission: any;
//         let token: any = "";
//         let platform: any = Platform.OS;
//         try {
//           permission = await Notifications?.requestPermissionsAsync();
//           token = (await Notifications?.getDevicePushTokenAsync())?.data;
//         } catch { }
//         if (permission?.status === "granted") {
//           analytics.getPeople().set({
//             "Push token": token || '',
//             $notifcations_preferences: "yes"
//           });
//           Segment?.cio?.identify(userId, {
//             "notifcations settings": "yes",
//             push_token: token || "",
//             email: email,
//           });
//           if (token !== "") {
//             Segment?.cio?.addDevice(userId, token, platform, { primary: true });
//           }
//         } else if (permission?.status === "denied") {
//           analytics.getPeople().set({
//             "Push token": token || '',
//             $notifcations_preferences: "no"
//           });
//           Segment?.cio?.identify(userId, {
//             "notifcations settings": "no",
//             push_token: token || "",
//             email: email,
//           });
//         }
//         analytics.track("login", { "logged in": true });
//         Segment?.cio?.track(userId, {
//           name: "login",
//           data: {
//             "logged in": true,
//           },
//         });
//         await getUserDisplayName();
//         await getUserLocation({ variables: { userId } });
//       }
//     })();
//   }, [loginResponse]);

//   return (
//     <Screen style={styles.SignIncontainer}>
//       <SafeAreaView style={styles.SignIncontainer}>
//         <Header
//           customBack={() => navigation.navigate("Onboarding1")}
//           showBackButton
//           title={LanguageTranslation("WELCOME", language)}
//           titleStyle={{ color: Colors.mainlyGreen }}
//         />
//         <KeyboardAvoidingView style={styles.screen}>
//           <ScrollView
//             style={styles.scrollView}
//             contentContainerStyle={styles.scrollViewContainer}
//             keyboardShouldPersistTaps="handled"
//             bounces={false}
//           >
//             <Input
//               right={<TextInput.Icon name={"email"} color={Colors.iconGray} />}
//               label={LanguageTranslation("EMAIL", language)}
//               error={emailError}
//               value={email}
//               onChangeText={setEmail}
//               autoFocus
//               returnKeyType="next"
//               onSubmitEditing={() => passwordRef.current?.focus()}
//               textContentType="emailAddress"
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//             <Input
//               label={LanguageTranslation("PASSWORD", language)}
//               right={
//                 <TextInput.Icon
//                   name={PVisible ? "eye" : "eye-off"}
//                   onPress={() => setPVisible(!PVisible)}
//                   color={Colors.iconGray}
//                 />
//               }
//               ref={passwordRef}
//               value={password}
//               onChangeText={setPassword}
//               returnKeyType="next"
//               onSubmitEditing={notFilled ? undefined : handleNext}
//               secureTextEntry={PVisible}
//               textContentType="password"
//             />
//             {loading ? (
//               <LoadingButton containerStyle={styles.button} />
//             ) : (
//               <Button
//                 style={styles.button}
//                 type="primary"
//                 labelStyle={styles.buttonText}
//                 label={LanguageTranslation("SIGN_IN", language)}
//                 onPress={handleNext}
//                 disabled={notFilled}
//               />
//             )}
//             <CustomForgotButton navigation={navigation} />
//           </ScrollView>
//         </KeyboardAvoidingView>
//       </SafeAreaView>
//     </Screen>
//   );
// };
// export default SignInScreen;

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ScrollView,
  Text,
  KeyboardAvoidingView,
  Platform,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import Header from "components/Header";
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
  SOCIAL_LOGIN,
} from "modules/Auth";
import { ACCESS_TOKEN } from "services/storage";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { isEmailValid } from "./helpers";
import { LanguageTranslation } from "utils/LanguageData";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserSavedLocationWithBound,
} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import CustomeLoadingButton from "components/CustomeLoadingButton";
import { styles } from "./styles";
import { GET_USER_LOCATION } from "modules/Program";
import CustomForgotButton from "./component/CustomForgotButton";
import * as Notifications from "expo-notifications";
import TitleText from "components/TitleText";
import * as AppleAuthentication from "expo-apple-authentication";
import ButtonSocialLogin from "components/ButtonSocialLogin";
import AppleSvg from "assets/svg/apple.svg";
import GoogleSvg from "assets/svg/google.svg";
import FacebookSvg from "assets/svg/facebook.svg";
import RegularText from "components/RegularText";
import * as AuthSession from "expo-auth-session";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { AccessToken, Profile, LoginManager } from "react-native-fbsdk-next";
import {
  useAuthRequest,
  makeRedirectUri,
  AuthRequestConfig,
  DiscoveryDocument,
} from "expo-auth-session";
import LoadingButton from "components/LoadinButton";

interface Props {
  navigation: any;
}

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const [PVisible, setPVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [sourceLogin, setSourceLogin] = useState(null);
  const [faceBookLoginSuccess, setFaceBookLoginSuccess] = useState(false);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const { Segment } = useSegment();
  const notFilled = password.length === 0 || email.length === 0;
  const client = useApolloClient();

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
  const initUser = async () => {
    let token = await AccessToken.getCurrentAccessToken();
    const response = await fetch(
      "https://graph.facebook.com/v2.5/me?fields=id,email,name,friends&access_token=" +
        token?.accessToken
    );
    const { email } = await response.json();

    return email;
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
            console.log("-----EMAIL----", EMAIL);
            SocialLogin({
              variables: {
                email: currentProfile?.email || EMAIL,
                socialType: "FACEBOOK",
                socialid: currentProfile?.userID,
              },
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
      signUpEvent("clicked sign in with Facebook", "Facebook");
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

  const [login, { data: loginResponseSimple }] =
    useMutation<LoginResponse>(LOGIN);

  const [SocialLogin, { data: socialLoginResponse, error: socialLoginError }] =
    useMutation<LoginResponse>(SOCIAL_LOGIN);

  const handleNext = useCallback(async () => {
    setLoading(true);
    if (!isEmailValid(email)) {
      setEmailError(LanguageTranslation("email_incorrect_format", language));
      return;
    }
    signUpEvent("clicked sign in with Email", "Email");
    login({ variables: { email, password } });
  }, [email, password]);

  useEffect(() => {
    if (socialLoginError?.toString() === "Error: ACCOUNT_NOT_EXISTS") {
      alert("Account with given email not exist please register first!");
      navigation?.replace("SignUpSocialScreen");
    }
  }, [socialLoginError]);

  const appleLogin = async () => {
    try {
      signUpEvent("clicked sign in with Apple", "Apple");
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      setEmail(credential?.email || "");
      SocialLogin({
        variables: {
          email: credential?.email || "",
          socialType: "APPLE",
          socialid: credential?.user,
        },
      });
      setSourceLogin("Apple");
      console.log(JSON.stringify(credential), " success ");
      // signed in
    } catch (e: any) {
      if (e?.code === "ERR_CANCELED") {
        console.log(JSON.stringify(e), " error if");
        // handle that the user canceled the sign-in flow
      } else {
        console.log(JSON.stringify(e), " error else");
        // handle other errors
      }
    }
  };

  GoogleSignin.configure({
    webClientId:
      "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  });
  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      SocialLogin({
        variables: {
          email: userInfo?.user?.email || "",
          socialid: userInfo?.user?.id,
          socialType: "GOOGLE",
        },
      });
      setSourceLogin("Google");
    } catch (error: any) {
      setGoogleLoading(false);
      console.log("-----error-----", error);
      if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
      } else {
        // some other error happened
      }
    }
  };

  const googleLogin = async () => {
    setGoogleLoading(true);
    signUpEvent("clicked sign in with Google", "Google");
    signIn();
  };

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

  const [getUserDisplayName, { data: userData, loading: userDataLoading }] =
    useLazyQuery(CURRENT_USER_DISPLAY_NAME, {
      fetchPolicy: "no-cache",
    });

  useEffect(() => {
    (async () => {
      let userID = await AsyncStorage.getItem("USER_ID");
      if (userID) {
        setUserId(userID);
      }
    })();
  }, [loginResponseSimple, socialLoginResponse]);

  useEffect(() => {
    if (locationData && !locationLoading && userData) {
      setUserSavedLocationWithBound(locationData);
      Segment?.cio?.identify(userData?.getCurrentUser?.id, {
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        email: email,
      });
      setLoading(false);
      navigation.replace("Root");
    }
  }, [locationData, locationLoading, userData]);

  useEffect(() => {
    (async () => {
      let loginResponse: any = loginResponseSimple || socialLoginResponse;
      if (loginResponse) {
        if (!socialLoginResponse) {
          if (!loginResponse?.login?.apiToken) {
            setLoading(false);
            alert("Error" + " Invalid email or password");
            return;
          }
        } else {
          if (!loginResponse?.loginSocial?.apiToken) {
            setLoading(false);
            alert("Error" + " Invalid email or password");
            return;
          }
        }
        const { userId, accessToken } =
          loginResponse?.login?.apiToken ||
          loginResponse?.loginSocial?.apiToken;
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem("USER_ID", userId);
        await AsyncStorage.setItem("ADDRESS", "true");
        await AsyncStorage.setItem("USER_EMAIL", email);
        const localStoreLanguage = await AsyncStorage.getItem("Language");
        if (localStoreLanguage) {
          Segment?.cio?.identify(userId, {
            "language code": localStoreLanguage,
            email: email,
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
        let permission: any;
        let token: any = "";
        let platform: any = Platform.OS;
        // try{
        // permission = await Notifications?.requestPermissionsAsync();
        // console.log(permission, " permission");
        // token = (await Notifications?.getDevicePushTokenAsync()).data;
        // console.log(token, " token");
        // }catch(error){
        //   console.log(token, " token");
        // }
        if (permission?.status === "granted") {
          analytics.getPeople().set({ $notifcations_preferences: "yes" });
          Segment?.cio?.identify(userId, {
            "notifcations settings": "yes",
            push_token: token || "",
            email: email,
          });
          if (token !== "") {
            Segment?.cio?.addDevice(userId, token, platform, { primary: true });
          }
        } else if (permission?.status === "denied") {
          analytics.getPeople().set({ $notifcations_preferences: "no" });
          Segment?.cio?.identify(userId, {
            "notifcations settings": "no",
            push_token: token || "",
            email: email,
          });
        }
        analytics.track("login", { "logged in": true });
        Segment?.cio?.track(userId, {
          name: "login",
          data: {
            "logged in": true,
          },
        });
        if (sourceLogin) {
          analytics.track("successful sign in", {
            "authentication source": sourceLogin,
          });
          Segment?.cio?.track(userId, {
            name: "successful sign in",
            data: {
              "authentication source": sourceLogin,
            },
          });
        }
        await getUserDisplayName();
        await getUserLocation({ variables: { userId } });
      }
      setGoogleLoading(false);
      setFaceBookLoading(false);
    })();
  }, [loginResponseSimple, socialLoginResponse]);

  return (
    <View style={[styles.SignIncontainer, { paddingVertical: 30 }]}>
      <Header
        customBack={() => navigation.navigate("Onboarding1")}
        showBackButton
        titleStyle={{ color: Colors.mainlyGreen }}
      />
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
          <TitleText style={styles.WelcomText}>
            {LanguageTranslation("WELCOME", language)}
          </TitleText>
          <Text style={styles.headerText}>
            {LanguageTranslation("LOG_IN_PLEASE", language)}
          </Text>
          {/* <ButtonSocialLogin
            style={styles.buttonSocialLoginStyle}
            type="primary"
            SocialSvg={GoogleSvg}
            labelStyle={styles.buttonTextSocial}
            label={LanguageTranslation("SIGN_UP_CONTINUE_GOOGLE", language)}
            onPress={googleLogin}
            disabled={false}
          />
          <ButtonSocialLogin
            style={styles.buttonSocialLoginStyle}
            type="primary"
            SocialSvg={FacebookSvg}
            labelStyle={styles.buttonTextSocial}
            label={LanguageTranslation("SIGN_UP_CONTINUE_FACEBOOK", language)}
            onPress={facebookLogin}
            disabled={false}
          /> */}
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
              label={LanguageTranslation("SIGN_UP_CONTINUE_GOOGLE", language)}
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
              label={LanguageTranslation("SIGN_UP_CONTINUE_FACEBOOK", language)}
              onPress={facebookLogin}
              disabled={false}
            />
          )}
          {Platform.OS === "ios" ? (
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyle}
              type="primary"
              SocialSvg={AppleSvg}
              labelStyle={styles.buttonTextSocial}
              label={LanguageTranslation("SIGN_UP_CONTINUE_APPLE", language)}
              onPress={appleLogin}
              disabled={false}
            />
          ) : null}
          <Text style={styles.orCenterText}>- or -</Text>
          <Input
            right={<TextInput.Icon name={"email"} color={Colors.iconGray} />}
            label={LanguageTranslation("EMAIL", language)}
            error={emailError}
            value={email}
            autoFocus={true}
            colorProp={Colors.iconGray}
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
                name={PVisible ? "eye" : "eye-off"}
                onPress={() => setPVisible(!PVisible)}
                color={Colors.iconGray}
              />
            }
            colorProp={Colors.iconGray}
            ref={passwordRef}
            value={password}
            onChangeText={setPassword}
            returnKeyType="next"
            onSubmitEditing={notFilled ? undefined : handleNext}
            secureTextEntry={PVisible}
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
              disabled={notFilled}
            />
          )}
          <RegularText
            onPress={() => navigation.replace("SignUpSocialScreen")}
            style={styles.notHaveAccount}
          >
            {`Don’t have an account? Sign up`}
          </RegularText>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};
export default SignInScreen;
