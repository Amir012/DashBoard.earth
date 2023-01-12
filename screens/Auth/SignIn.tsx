import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useApolloClient, useLazyQuery, useMutation } from '@apollo/client';
import Header from 'components/Header';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import Button from 'components/Button';
import Input from 'components/Input';
import { TextInput } from 'react-native-paper';
import { LOGIN, IS_LOGGED_IN, USER_ID, LoginResponse, CURRENT_USER_DISPLAY_NAME, SOCIAL_LOGIN_NEW } from 'modules/Auth';
import { ACCESS_TOKEN } from 'services/storage';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { isEmailValid } from './helpers';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData, LoggedInUserEmail, LoggedInUserId, UserSavedLocationWithBound } from 'services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import LoadingButton from 'components/LoadinButton';
import { styles } from './styles';
import { GET_USER_LOCATION } from 'modules/Program';
import CustomForgotButton from './component/CustomForgotButton';
import * as Notifications from "expo-notifications";

interface Props {
  navigation: any
}

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const [PVisible, setPVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserSavedLocationWithBound = useSetRecoilState(UserSavedLocationWithBound);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const { Segment } = useSegment();
  const notFilled = password.length === 0 || email.length === 0;
  const client = useApolloClient();
  const [login, { data: loginResponse }] =
    useMutation<LoginResponse>(LOGIN);

  const [socialLogin, { data: loginResponseSocial }] =
    useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);

  const handleNext = useCallback(async () => {
    setLoading(true);
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation('email_incorrect_format', language)}`
      );
      return;
    }
    login({ variables: { email, password } });
  }, [email, password]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: 'no-cache',
    });

  const [getUserDisplayName, { data: userData, loading: userDataLoading }] =
    useLazyQuery(CURRENT_USER_DISPLAY_NAME, {
      fetchPolicy: 'no-cache',
    });

  useEffect(() => {
    (async () => {
      let userID = await AsyncStorage.getItem('USER_ID');
      if (userID) {
        setUserId(userID);
      }
    })();
  }, [loginResponse])

  useEffect(() => {
    if (locationData && !locationLoading && userData) {
      setUserSavedLocationWithBound(locationData);
      Segment?.cio?.identify(userData?.getCurrentUser?.id, {
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        email: email,
      });
      setLoading(false);
      navigation.replace('Root');
    }
  }, [locationData, locationLoading, userData]);

  useEffect(() => {
    (async () => {
      if (loginResponse) {
        if (!loginResponse?.login?.apiToken) {
          setLoading(false);
          alert('Error' + ' Invalid email or password');
          return;
        }
        const { userId, accessToken } = loginResponse?.login?.apiToken;
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem('USER_ID', userId);
        await AsyncStorage.setItem('ADDRESS', 'true');
        await AsyncStorage.setItem("USER_EMAIL", email);
        const localStoreLanguage = await AsyncStorage.getItem('Language');
        if(localStoreLanguage){
          Segment?.cio?.identify(userId, {
            "Selected language": localStoreLanguage,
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
        try {
          permission = await Notifications.requestPermissionsAsync();
          token = (await Notifications.getDevicePushTokenAsync()).data;
        } catch { }
        if (permission?.status === "granted") {
          analytics.people_set({ $notifcations_preferences: "yes" });
          Segment?.cio?.identify(userId, {
            "notifcations settings": "yes",
            push_token: token || '',
            email: email,
          });
          if(token !== ""){
            Segment?.cio?.addDevice(userId, token, platform, { primary: true });
          }
        } else if (permission?.status === "denied") {
          analytics.people_set({ $notifcations_preferences: "no" });
          Segment?.cio?.identify(userId, {
            "notifcations settings": "no",
            push_token: token || '',
            email: email,
          });
        }
        analytics.track('login', { 'logged in': true });
        Segment?.cio?.track(userId, {
          name: 'login',
          data: {
            'logged in': true
          }
        });
        await getUserDisplayName();
        await getUserLocation({ variables: { userId } });
      }
    })();
  }, [loginResponse]);

  return (
    <Screen style={styles.SignIncontainer}>
      <SafeAreaView style={styles.SignIncontainer}>
        <Header
          customBack={() => navigation.navigate('Onboarding1')}
          showBackButton
          title={LanguageTranslation('WELCOME', language)}
          titleStyle={{ color: Colors.mainlyGreen }}
        />
        <KeyboardAvoidingView style={styles.screen}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContainer}
            keyboardShouldPersistTaps='handled'
            bounces={false}
          >
            <Input
              right={<TextInput.Icon name={'email'} color={Colors.iconGray} />}
              label={LanguageTranslation('EMAIL', language)}
              error={emailError}
              value={email}
              onChangeText={setEmail}
              autoFocus
              returnKeyType='next'
              onSubmitEditing={() => passwordRef.current?.focus()}
              textContentType='emailAddress'
              keyboardType='email-address'
              autoCapitalize='none'
            />
            <Input
              label={LanguageTranslation('PASSWORD', language)}
              right={
                <TextInput.Icon
                  name={PVisible ? 'eye' : 'eye-off'}
                  onPress={() => setPVisible(!PVisible)}
                  color={Colors.iconGray}
                />
              }
              ref={passwordRef}
              value={password}
              onChangeText={setPassword}
              returnKeyType='next'
              onSubmitEditing={notFilled ? undefined : handleNext}
              secureTextEntry={PVisible}
              textContentType='password'
            />
            {loading ? (
              <LoadingButton containerStyle={styles.button} />
            ) : (
              <Button
                style={styles.button}
                type='primary'
                labelStyle={styles.buttonText}
                label={LanguageTranslation('SIGN_IN', language)}
                onPress={handleNext}
                disabled={notFilled}
              />
            )}
            <CustomForgotButton navigation={navigation} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};
export default SignInScreen;





// import React, { useCallback, useEffect, useRef, useState } from "react";
// import {
//   ScrollView,
//   Text,
//   KeyboardAvoidingView,
//   Platform,
//   View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//   useApolloClient,
//   useLazyQuery,
//   useMutation,
//   useQuery,
// } from "@apollo/client";
// import Header from "components/Header";
// import Colors from "constants/Colors";
// import Button from "components/Button";
// import Input from "components/Input";
// import { TextInput } from "react-native-paper";
// import {
//   LOGIN,
//   IS_LOGGED_IN,
//   USER_ID,
//   LoginResponse,
//   CURRENT_USER_DISPLAY_NAME,
//   SOCIAL_LOGIN,
//   SOCIAL_LOGIN_NEW,
//   GET_USER_ADDRESS,
//   CREATE_USER_SETTINGS_AND_PROFILE,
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
// import CustomeLoadingButton from "components/CustomeLoadingButton";
// import { styles } from "./styles";
// import { GET_USER_EMAIL, GET_USER_LOCATION } from "modules/Program";
// import CustomForgotButton from "./component/CustomForgotButton";
// import * as Notifications from "expo-notifications";
// import TitleText from "components/TitleText";
// import * as AppleAuthentication from "expo-apple-authentication";
// import ButtonSocialLogin from "components/ButtonSocialLogin";
// import AppleSvg from "assets/svg/apple.svg";
// import GoogleSvg from "assets/svg/google.svg";
// import FacebookSvg from "assets/svg/facebook.svg";
// import RegularText from "components/RegularText";
// // import Facebook from 'expo-auth-session/providers/facebook';
// // import * as AuthSession from 'expo-auth-session';
// // import {
// //   GoogleSignin,
// //   GoogleSigninButton,
// //   statusCodes,
// // } from "@react-native-google-signin/google-signin";
// // import {
// //   AccessToken,
// //   Profile,
// //   LoginManager,
// //   AuthenticationToken,
// // } from "react-native-fbsdk-next";
// // import {
// //   useAuthRequest,
// //   makeRedirectUri,
// //   AuthRequestConfig,
// //   DiscoveryDocument
// // } from 'expo-auth-session'
// import LoadingButton from "components/LoadinButton";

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
//   const [appleLoading, setAppleLoading] = useState(false);
//   const [googleLoading, setGoogleLoading] = useState(false);
//   const [faceBookLoading, setFaceBookLoading] = useState(false);
//   const setUserId = useSetRecoilState(LoggedInUserId);
//   const setUserEmail = useSetRecoilState(LoggedInUserEmail);
//   const setUserSavedLocationWithBound = useSetRecoilState(
//     UserSavedLocationWithBound
//   );
//   const [emailError, setEmailError] = useState<string | undefined>(undefined);
//   const { Segment } = useSegment();
//   const notFilled = password.length === 0 || email.length === 0;
//   const client = useApolloClient();
//   const [
//     socialLogin,
//     { data: loginResponseSocial, error: loginResponError },
//   ]: any = useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);
//   const [userAddress, { data: userAddressData, error: userAddressError }] =
//     useLazyQuery(GET_USER_ADDRESS, {
//       fetchPolicy: "network-only",
//     });

//   const [createUserSettings] = useMutation<unknown>(
//     CREATE_USER_SETTINGS_AND_PROFILE
//   );

//   const [login, { data: loginResponseSimple }] =
//     useMutation<LoginResponse>(LOGIN);

//   const handleNext = useCallback(async () => {
//     setLoading(true);
//     if (!isEmailValid(email)) {
//       setEmailError(LanguageTranslation("email_incorrect_format", language));
//       return;
//     }
//     await login({ variables: { email, password } }).then(
//       async (response: any) => {
//         await AsyncStorage.setItem(
//           ACCESS_TOKEN,
//           response?.data?.login?.apiToken?.accessToken
//         );
//         await AsyncStorage.setItem(
//           "USER_ID",
//           response?.data?.login?.apiToken?.userId
//         );
//       }
//     );
//   }, [email, password]);

//   const appleLogin = async () => {
//     try {
//       setAppleLoading(true);
//       const credential = await AppleAuthentication.signInAsync({
//         requestedScopes: [
//           AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
//           AppleAuthentication.AppleAuthenticationScope.EMAIL,
//         ],
//       });

//       Segment?.cio?.trackAnonymous({
//         name: "Apple SignIn",
//         data: {
//           email: credential?.email || "",
//           code: credential?.user,
//         },
//       });
//       setEmail(credential?.email || "");
//       socialLogin({
//         variables: {
//           email: credential?.email || "",
//           socialType: "APPLE",
//           socialid: credential?.user,
//         },
//       }).then(async (response: any) => {
//         await AsyncStorage.setItem(
//           ACCESS_TOKEN,
//           response?.data?.socialSignon?.result?.apitoken?.accessToken
//         );
//         await AsyncStorage.setItem(
//           "USER_ID",
//           response?.data?.socialSignon?.result?.apitoken?.userId
//         );
//       }).catch((error:any)=>{
//         setAppleLoading(false);
//         if(error?.toString() === "Error: Email_IS_Null"){
//           alert("Email is not register, Please SignUp before LogIn");
//           navigation.navigate("SignUpSocialScreen");
//         }
//       });
//       // signed in
//     } catch (e: any) {
//       setAppleLoading(false);
//     }
//   };

//   const signIn = async () => {};

//   const googleLogin = async () => {
//     setGoogleLoading(true);
//     signIn();
//     console.log("Google Login");
//   };

//   useEffect(() => {
//     if (emailError) setEmailError(undefined);
//   }, [email]);

//   const [getUserLocation, { data: locationData, loading: locationLoading }] =
//     useLazyQuery(GET_USER_LOCATION, {
//       fetchPolicy: "no-cache",
//     });

//   const [getUserEmail, { data: userEmail, error: userEmailError }] =
//     useLazyQuery(GET_USER_EMAIL, {
//       fetchPolicy: "no-cache",
//     });

//   const [getUserDisplayName, { data: userData }] = useLazyQuery(
//     CURRENT_USER_DISPLAY_NAME,
//     {
//       fetchPolicy: "no-cache",
//     }
//   );

//   useEffect(() => {
//     (async () => {
//       let userID = await AsyncStorage.getItem("USER_ID");
//       if (userID) {
//         setUserId(userID);
//       }
//     })();
//   }, [loginResponseSimple, loginResponseSocial]);

//   useEffect(() => {
//     if (userAddressData?.user?.addressesByOwnerId?.nodes?.length <= 0) {
//       setAppleLoading(false);
//       navigation.navigate("WelcomeScreen", {
//         Previous_Screen: "LAWin",
//         userSettingId: null,
//       });
//     } else if (locationData && !locationLoading && userData) {
//       setUserSavedLocationWithBound(locationData);
//       Segment?.cio?.identify(userData?.getCurrentUser?.id, {
//         first_name: userData?.getCurrentUser?.userSetting?.firstName,
//         last_name: userData?.getCurrentUser?.userSetting?.lastName,
//         email: email,
//       });
//       setAppleLoading(false);
//       setLoading(false);
//       navigation.replace("Root");
//     }
//   }, [locationData, locationLoading, userData, userAddressData]);

//   useEffect(() => {
//     if (loginResponseSocial || loginResponseSimple) {
//       let loginResponse: any = loginResponseSimple || loginResponseSocial;
//       if (!loginErrorHandle(loginResponse)) {
//         const userId =
//           loginResponse?.login?.apiToken?.userId ||
//           loginResponse?.socialSignon?.result?.apitoken?.userId;
//         getUserEmail({ variables: { userId } });
//         userAddress({
//           variables: {
//             userId,
//           },
//         });
//       }
//     }
//   }, [loginResponseSocial, loginResponseSimple]);

//   useEffect(() => {
//     if (loginResponseSocial?.socialSignon?.result?.isNewUser && userEmail) {
//       const displayName = `${
//         userEmail?.getCurrentUser?.userSetting?.firstName
//       } ${userEmail?.getCurrentUser?.userSetting?.lastName
//         ?.charAt(0)
//         .toUpperCase()}`;
//       let { userId } = loginResponseSocial?.socialSignon?.result?.apitoken;
//       createUserSettings({
//         variables: {
//           userId,
//           displayName: displayName || "",
//           firstName: userEmail?.getCurrentUser?.userSetting?.firstName || "",
//           lastName: userEmail?.getCurrentUser?.userSetting?.lastName || "",
//         },
//       })
//         .then(async (res: any) => {
//           analytics.identify(userId);
//           analytics.alias();
//           analytics.people_set({
//             $first_name: userEmail?.getCurrentUser?.userSetting?.firstName,
//             $last_name: userEmail?.getCurrentUser?.userSetting?.lastName,
//             $email: userEmail?.user?.emailsByOwnerId?.nodes[0]?.email,
//             $date: new Date().toDateString(),
//           });
//           await AsyncStorage.setItem(
//             "ID",
//             res?.data?.createUserSetting?.userSetting?.id
//           );
//           navigation.navigate("WelcomeScreen", {
//             Previous_Screen: "LAWin",
//             userSettingId: res?.data?.createUserSetting?.userSetting?.id,
//           });
//         })
//         .catch((error) =>
//           alert("createUserSettings error" + JSON.stringify(error))
//         );
//     }
//   }, [loginResponseSocial, userEmail]);

//   const loginErrorHandle = (loginResponse: any) => {
//     let error = false;
//     if (!loginResponseSocial) {
//       if (!loginResponse?.login?.apiToken) {
//         setLoading(false);
//         alert("Error" + " Invalid email or password");
//         error = true;
//         setLoading(false);
//       }
//     } else {
//       if (!loginResponse?.socialSignon?.result?.apitoken) {
//         setLoading(false);
//         alert("Error" + " Invalid email or password");
//         error = true;
//         setLoading(false);
//       }
//     }
//     return error;
//   };

//   useEffect(() => {
//     (async () => {
//       let loginResponse: any = loginResponseSimple || loginResponseSocial;
//       // console.log(loginResponse,userEmail);
//       if (!loginResponse?.socialSignon?.result?.isNewUser && userEmail) {
//         if (!loginErrorHandle(loginResponse)) {
//           let email = "";
//           if (userEmail?.user?.emailsByOwnerId?.nodes?.length > 0) {
//             email = userEmail?.user?.emailsByOwnerId?.nodes[0]?.email;
//           }
//           const { userId, accessToken } =
//             loginResponse?.login?.apiToken ||
//             loginResponse?.socialSignon?.result?.apitoken;
//           await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
//           await AsyncStorage.setItem("USER_ID", userId);
//           await AsyncStorage.setItem("ADDRESS", "true");
//           await AsyncStorage.setItem("USER_EMAIL", email);
//           const localStoreLanguage = await AsyncStorage.getItem("Language");
//           if (localStoreLanguage) {
//             Segment?.cio?.identify(userId, {
//               "Selected language": localStoreLanguage,
//               email: email,
//             });
//           }
//           client.writeQuery({
//             query: USER_ID,
//             data: { getCurrentUserId: userId },
//           });
//           client.writeQuery({
//             query: IS_LOGGED_IN,
//             data: {
//               isLoggedIn: await AsyncStorage.getItem(ACCESS_TOKEN),
//             },
//           });
//           setUserId(userId);
//           setUserEmail(email);
//           let permission: any;
//           let token: any = "";
//           let platform: any = Platform.OS;
//           try {
//             permission = await Notifications.requestPermissionsAsync();
//             token = (await Notifications.getDevicePushTokenAsync()).data;
//           } catch {}
//           if (permission?.status === "granted") {
//             analytics.people_set({ $notifcations_preferences: "yes" });
//             Segment?.cio?.identify(userId, {
//               "notifcations settings": "yes",
//               push_token: token || "",
//               email: email,
//             });
//             if (token !== "") {
//               Segment?.cio?.addDevice(userId, token, platform, {
//                 primary: true,
//               });
//             }
//           } else if (permission?.status === "denied") {
//             analytics.people_set({ $notifcations_preferences: "no" });
//             Segment?.cio?.identify(userId, {
//               "notifcations settings": "no",
//               push_token: token || "",
//               email: email,
//             });
//           }
//           analytics.track("login", { "logged in": true });
//           Segment?.cio?.track(userId, {
//             name: "login",
//             data: {
//               "logged in": true,
//             },
//           });
//           await getUserDisplayName();
//           await userAddress({ variables: { userId } });
//           await getUserLocation({ variables: { userId } });
//         }
//       }
//       setGoogleLoading(false);
//       setFaceBookLoading(false);
//     })();
//   }, [loginResponseSimple, loginResponseSocial, loginResponError, userEmail]);

//   return (
//     <View style={[styles.SignIncontainer, { paddingVertical: 30 }]}>
//       <Header
//         customBack={() => navigation.navigate("Onboarding1")}
//         showBackButton
//         titleStyle={{ color: Colors.mainlyGreen }}
//       />
//       <KeyboardAvoidingView
//         style={styles.screen}
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//       >
//         <ScrollView
//           style={styles.scrollView}
//           contentContainerStyle={styles.scrollViewContainer}
//           keyboardShouldPersistTaps="handled"
//           bounces={false}
//         >
//           <TitleText style={styles.WelcomText}>
//             {LanguageTranslation("WELCOME", language)}
//           </TitleText>
//           <Text style={styles.headerText}>
//             {LanguageTranslation("LOG_IN_PLEASE", language)}
//           </Text>
//           {/* <ButtonSocialLogin
//             style={styles.buttonSocialLoginStyle}
//             type="primary"
//             SocialSvg={GoogleSvg}
//             labelStyle={styles.buttonTextSocial}
//             label={LanguageTranslation("SIGN_UP_CONTINUE_GOOGLE", language)}
//             onPress={googleLogin}
//             disabled={false}
//           />
//           <ButtonSocialLogin
//             style={styles.buttonSocialLoginStyle}
//             type="primary"
//             SocialSvg={FacebookSvg}
//             labelStyle={styles.buttonTextSocial}
//             label={LanguageTranslation("SIGN_UP_CONTINUE_FACEBOOK", language)}
//             // onPress={facebookLogin}
//             disabled={false}
//           /> */}
//           {/* {googleLoading ? 
//               <CustomeLoadingButton indicatorColor={Colors.primaryGround900} containerStyle={styles.buttonSocialLoginStyle} />:
//             <ButtonSocialLogin
//                 style={styles.buttonSocialLoginStyle}
//                 type='primary'
//                 SocialSvg={GoogleSvg}
//                 labelStyle={styles.buttonTextSocial}
//                 label={LanguageTranslation('SIGN_UP_CONTINUE_GOOGLE', language)}
//                 onPress={googleLogin}
//                 disabled={false}
//               />}
//             {faceBookLoading ? 
//               <CustomeLoadingButton indicatorColor={Colors.primaryGround900} containerStyle={styles.buttonSocialLoginStyle} />:
//                <ButtonSocialLogin
//                 style={styles.buttonSocialLoginStyle}
//                 type='primary'
//                 SocialSvg={FacebookSvg}
//                 labelStyle={styles.buttonTextSocial}
//                 label={LanguageTranslation('SIGN_UP_CONTINUE_FACEBOOK', language)}
//                 onPress={facebookLogin}
//                 disabled={false}
//               />} */}
//           {/* <AppleAuthentication.AppleAuthenticationButton
//                 buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
//                 buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
//                 style={{
//                   marginTop: 20,
//                   borderWidth:0.5,
//                   borderRadius:22,
//                   marginHorizontal: 15,
//                   padding:22,
//                   backgroundColor: Colors.white,
//                 }}
//                 onPress={appleLogin}
//               /> */}
//           {Platform.OS === "ios" ? (
//             <>
//               {appleLoading ? (
//                 <CustomeLoadingButton
//                   indicatorColor={Colors.primaryGround900}
//                   containerStyle={styles.buttonSocialLoginStyle}
//                 />
//               ) : (
//                 <ButtonSocialLogin
//                   style={styles.buttonSocialLoginStyle}
//                   type="primary"
//                   SocialSvg={AppleSvg}
//                   labelStyle={styles.buttonTextSocial}
//                   label={LanguageTranslation(
//                     "SIGN_UP_CONTINUE_APPLE",
//                     language
//                   )}
//                   onPress={appleLogin}
//                   disabled={false}
//                 />
//               )}
//             </>
//           ) : null}
//           <Text style={styles.orCenterText}>{Platform.OS === "ios" && '- or -'}</Text>
//           <Input
//             right={<TextInput.Icon name={"email"} color={Colors.iconGray} />}
//             label={LanguageTranslation("EMAIL", language)}
//             error={emailError}
//             value={email}
//             autoFocus={true}
//             colorProp={Colors.iconGray}
//             onChangeText={setEmail}
//             returnKeyType="next"
//             onSubmitEditing={() => passwordRef.current?.focus()}
//             textContentType="emailAddress"
//             keyboardType="email-address"
//             autoCapitalize="none"
//           />
//           <Input
//             label={LanguageTranslation("PASSWORD", language)}
//             right={
//               <TextInput.Icon
//                 name={PVisible ? "eye" : "eye-off"}
//                 onPress={() => setPVisible(!PVisible)}
//                 color={Colors.iconGray}
//               />
//             }
//             colorProp={Colors.iconGray}
//             ref={passwordRef}
//             value={password}
//             onChangeText={setPassword}
//             returnKeyType="next"
//             onSubmitEditing={notFilled ? undefined : handleNext}
//             secureTextEntry={PVisible}
//             textContentType="password"
//           />
//           <CustomForgotButton navigation={navigation} />
//           {loading ? (
//             <LoadingButton containerStyle={styles.button} />
//           ) : (
//             <Button
//               style={[styles.button, { marginBottom: 25 }]}
//               type="primary"
//               labelStyle={styles.buttonText}
//               label={LanguageTranslation("LOG_IN", language)}
//               onPress={handleNext}
//               disabled={notFilled}
//             />
//           )}
//           <RegularText
//             onPress={() => navigation.replace("SignUpSocialScreen")}
//             style={styles.notHaveAccount}
//           >
//             {`Don’t have an account? Sign up`}
//           </RegularText>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };
// export default SignInScreen;
