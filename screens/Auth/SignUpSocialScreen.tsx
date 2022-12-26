import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  KeyboardAvoidingView,
  View,
  Platform,
  Image,
} from "react-native";
import Header from "components/Header";
import Colors from "constants/Colors";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import { EsTermsURI, termsURI } from "services/links";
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
  RegisterResponse,
  SEND_EMAIL_VERIFICATION,
  SOCIAL_REGISTER,
  USER_ID,
} from "modules/Auth";
import { useApolloClient, useMutation } from "@apollo/client";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { CREATE_MEMBERSHIP_MUTATION, GET_ORGANIZATION } from "modules/Actions";
import { ACCESS_TOKEN } from "services/storage";
import LoadingButton from "components/LoadinButton";
interface Props {
  navigation: any;
  route: any;
}

const SignUpSocialScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [loading, setLoading] = useState(false);
  const [defaultLanguage, setDefaultLanguage] = useState();
  const { Segment } = useSegment();
  const client = useApolloClient();
  const setUserID = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [socialRegister, { data: registerResponse, error: registerError }] =
    useMutation<RegisterResponse>(SOCIAL_REGISTER);
  const [createUserSettings, { data: settingsResponse }] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );
  const [sendEmail] = useMutation<unknown>(SEND_EMAIL_VERIFICATION);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);

  const handleNext = () => {
    navigation.navigate("SignUp");
  };

  const signIn = async () => {};
  // const [resquest, response, promptAsync] = Google?.useIdTokenAuthRequest({
  //   clientId: "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  //   iosClientId: "57421375169-c6n7c3mc1efuql9m4d63jt2aaqft9vth.apps.googleusercontent.com",
  //   androidClientId: "57421375169-0bla6cbrcrncsjc2fj44vempogmm4kdk.apps.googleusercontent.com",
  // });
  // const useProxy = useProxyEnabled(redirectUriOptions);

  const signUpSuccess = (response: any, credential: any) => {
    (async () => {
      let selectedLanguage: any = await AsyncStorage.getItem("Language");
      setDefaultLanguage(selectedLanguage);
      if (registerResponse) {
        let firstName = credential?.fullName?.givenName;
        let lastName = credential?.fullName?.familyName;
        const { userId, accessToken } =
          response?.data?.registerSocial?.apiToken;
        Segment?.cio?.identify(userId, {
          first_name: firstName,
          last_name: lastName,
          email: credential?.email,
        });
        setUserID(userId);
        setUserEmail(credential?.email);
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem("USER_ID", userId);
        await AsyncStorage.setItem("USER_EMAIL", credential?.email);
        console.log(" testing ");
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        const displayName = `${firstName} ${lastName.charAt(0).toUpperCase()}`;
        await createUserSettings({
          variables: { userId, displayName, firstName, lastName },
        }).then(async (res: any) => {
          analytics.identify(userId);
          analytics.alias();
          analytics.people_set({
            $first_name: firstName,
            $last_name: lastName,
            $email: credential?.email,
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
      }
    })();
    setLoading(false);
  };

  const appleLogin = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      alert(JSON.stringify(credential));
      setLoading(true);
      socialRegister({
        variables: {
          email: credential?.email,
          socialtype: "APPLE",
          socialid: credential?.identityToken,
        },
      })
        .catch((error) => {
          setLoading(false);
          console.log(" testing ", error);
          if (error?.message === "PASSWORD_INSECURE") {
            alert("Password is Insecure");
          }
        })
        .then((response: any) => {
          (async () => {
            if (response) {
              analytics.track("create alias", {
                distinct_id: response?.data?.registerSocial?.apiToken?.userId,
              });
              Segment?.cio?.track(
                response?.data?.registerSocial?.apiToken?.userId,
                {
                  name: "create alias",
                  data: {
                    "Distinct ID":
                      response?.data?.registerSocial?.apiToken?.userId,
                  },
                }
              );
              analytics.track("onboarding - account creation", {
                distinct_id: response?.data?.registerSocial?.apiToken?.userId,
              });
              Segment?.cio?.track(
                response?.data?.registerSocial?.apiToken?.userId,
                {
                  name: "onboarding - account creation",
                }
              );
              Segment?.cio?.track(
                response?.data?.registerSocial?.apiToken?.userId,
                {
                  name: "onboarding - create account",
                  data: {
                    email: credential?.email || "",
                    "first name": credential?.fullName?.givenName,
                    "last name": credential?.fullName?.familyName,
                    "user Id": response?.data?.registerSocial?.apiToken?.userId,
                    date: new Date().toDateString(),
                  },
                }
              );
              const localStoreLanguage = await AsyncStorage.getItem("Language");
              if (localStoreLanguage) {
                Segment?.cio?.identify(
                  response?.data?.registerSocial?.apiToken?.userId,
                  {
                    "Selected language": localStoreLanguage,
                    email: credential?.email || "",
                  }
                );
              }
              sendEmail({ variables: { email: credential?.email } });
            }
            if (ParamsList?.orgId) {
              createMembership({
                variables: {
                  actorId: response?.data?.register?.apiToken?.userId,
                  entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
                },
                refetchQueries: [GET_ORGANIZATION],
              }).then((res) => {
                if (
                  res?.data?.createMembership?.membership?.entity?.displayName
                ) {
                  analytics.people_union({
                    $org_memberships:
                      res?.data?.createMembership?.membership?.entity
                        ?.displayName,
                  });
                }
              });
            }
            console.log(" testing  jsbh");
            signUpSuccess(response, credential);
          })();
          // console.log(JSON.stringify(credential), ' success ');
          // signed in
        });
    } catch (e: any) {
      alert(JSON.stringify(e));
      setLoading(false);
      console.log(JSON.stringify(e));
      if (e?.code == "ERR_CANCELED") {
        console.log(JSON.stringify(e), " error if");
        // handle that the user canceled the sign-in flow
      } else {
        console.log(JSON.stringify(e), " error else");
        // handle other errors
      }
    }
  };

  const facebookLogin = async () => {
    console.log("Facebook Login");
  };

  // const [resquest, response, promptAsync] = Google?.useIdTokenAuthRequest({
  //   clientId: "57421375169-gjocqlmc8gtmu70ra5ls3c2fmkehlnb5.apps.googleusercontent.com",
  //   iosClientId: "57421375169-c6n7c3mc1efuql9m4d63jt2aaqft9vth.apps.googleusercontent.com",
  //   androidClientId: "57421375169-0bla6cbrcrncsjc2fj44vempogmm4kdk.apps.googleusercontent.com",
  // });

  // console.log(response, " testing ");

  // useEffect(()=>{
  //   console.log(JSON.stringify(response), " response ", resquest);
  //   if(response?.type === "success"){
  //     console.log(response?.authentication?.accessToken);
  //     fetchUserInfo(response?.authentication?.accessToken);
  //   }
  // },[response])

  // const fetchUserInfo= async(token: any) => {
  //   let response = await fetch("https://www.googleapis.com/userinfo/v2/me",{
  //     headers: {
  //       Authorization: `Bearer ${token}`
  //     }
  //   })
  //   let userInfo = await response?.json();
  //   console.log(userInfo);
  // }

  const googleLogin = async () => {
    signIn();
  };

  const handleGoBack = async () => {
    navigation.goBack();
  };

  useEffect(() => {
    (async () => {
      let selectedLanguage: any = await AsyncStorage.getItem("Language");
      setDefaultLanguage(selectedLanguage);
    })();
  }, []);

  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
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
        <TitleText style={{ alignSelf: "center", color: Colors.mainlyGreen }}>
          {LanguageTranslation("SIGN_UP", language)}
        </TitleText>
        <TitleText style={styles.headerTextSignUp}>
          {LanguageTranslation("SIGN_UP_CREATE_ACCOUNT", language)}
        </TitleText>
        {/* <GoogleSigninButton
            style={{ width: 192, height: 48 }}
            size={GoogleSigninButton.Size.Wide}
            color={GoogleSigninButton.Color.Dark}
            onPress={googleLogin}
          />; */}
        <ButtonSocialLogin
          style={styles.buttonSocialLoginStyleSignUp}
          type="primary"
          SocialSvg={GoogleSvg}
          labelStyle={styles.buttonTextSocial}
          label={LanguageTranslation("SIGN_UP_CONTINUE_GOOGLE", language)}
          onPress={googleLogin}
          disabled={false}
        />
        <ButtonSocialLogin
          style={styles.buttonSocialLoginStyleSignUp}
          type="primary"
          SocialSvg={FacebookSvg}
          labelStyle={styles.buttonTextSocial}
          label={LanguageTranslation("SIGN_UP_CONTINUE_FACEBOOK", language)}
          onPress={facebookLogin}
          disabled={false}
        />
        {loading ? (
          <LoadingButton
            containerStyle={[
              styles.buttonSocialLoginStyleSignUp,
              { backgroundColor: Colors.black },
            ]}
          />
        ) : (
          // <AppleAuthentication.AppleAuthenticationButton
          //   buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
          //   buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
          //   cornerRadius={20}
          //   style={{
          //     marginTop: 20,
          //     marginHorizontal: 25,
          //     padding:24,
          //     backgroundColor: Colors.white,
          //   }}
          //   onPress={appleLogin}
          // />
          <ButtonSocialLogin
            style={styles.buttonSocialLoginStyle}
            type="primary"
            SocialSvg={AppleSvg}
            labelStyle={styles.buttonTextSocial}
            label={LanguageTranslation("SIGN_UP_CONTINUE_APPLE", language)}
            onPress={appleLogin}
            disabled={false}
          />
        )}
        <Text style={styles.orCenterText}>- or -</Text>

        <Button
          style={styles.button}
          type="primary"
          labelStyle={styles.buttonText}
          label={LanguageTranslation("SIGN_UP_WITH_EMAIL", language)}
          onPress={handleNext}
        />

        <View style={{ marginTop: 40, width: "100%" }}>
          <Image
            style={{ width: "100%", height: 270 }}
            resizeMode={"cover"}
            source={require("../../assets/images/signUpBG.png")}
          />
          <View style={{ position: "absolute", alignSelf: "center" }}>
            <RegularText style={styles.LaSignupTermText}>
              {`${LanguageTranslation("email_password_terms", language)} `}
            </RegularText>
            <RegularText
              onPress={handleTermsPress}
              style={styles.LaSignupLinkText}
            >
              {LanguageTranslation("T&C", language)}
            </RegularText>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignUpSocialScreen;
