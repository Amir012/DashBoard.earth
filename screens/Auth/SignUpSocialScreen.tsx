import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  KeyboardAvoidingView,
  View,
  Platform,
  Image,
  TouchableOpacity,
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
  GET_USER_ADDRESS,
  LoginResponse,
  RegisterResponse,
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
import { async } from "@firebase/util";

interface Props {
  navigation: any;
  route: any;
}

const SignUpSocialScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [loading, setLoading] = useState(false);
  const [defaultLanguage, setDefaultLanguage] = useState();
  const [googleLoading, setGoogleLoading] = useState(false);
  const [faceBookLoading, setFaceBookLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);

  const [getUserEmail, { data: userEmail }] = useLazyQuery(GET_USER_EMAIL, {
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
  const [socialRegister, { data: SocialResponse }]: any =
    useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);

  const [userAddress, { data: userAddressData, error: userAddressError }] =
    useLazyQuery(GET_USER_ADDRESS, {
      fetchPolicy: "network-only",
    });
  const [sendEmail] = useMutation<unknown>(SEND_EMAIL_VERIFICATION);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const handleNext = () => {
    navigation.navigate("SignUp");
  };
  const signIn = async () => {};
  useEffect(() => {
    if (SocialResponse) {
      (async () => {
        await userAddress({
          variables: {
            userId: SocialResponse?.socialSignon?.result?.apitoken?.userId,
          },
        });
        await getUserEmail({
          variables: {
            userId: SocialResponse?.socialSignon?.result?.apitoken?.userId,
          },
        });
      })();
    }
  }, [SocialResponse]);

  useEffect(() => {
    if (userEmail && userAddressData) {
      successCallFun(
        SocialResponse,
        userEmail?.user?.emailsByOwnerId?.nodes[0]?.email,
        userEmail?.getCurrentUser?.userSetting?.firstName,
        userEmail?.getCurrentUser?.userSetting?.lastName
      );
    }
  }, [userEmail, userAddressData, userAddressError]);

  const signUpSuccess = (
    response: any,
    userEmail: any,
    firstName: any,
    lastName: any
  ) => {
    (async () => {
      if (response) {
        const { userId, accessToken } =
          response?.socialSignon?.result?.apitoken;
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
        if (response?.socialSignon?.result?.isNewUser) {
          const displayName = `${firstName} ${lastName
            ?.charAt(0)
            .toUpperCase()}`;
          await createUserSettings({
            variables: {
              userId,
              displayName: displayName || "",
              firstName: firstName || "",
              lastName: lastName || "",
            },
          })
            .then(async (res: any) => {
              analytics.identify(userId);
              analytics.alias();
              analytics.people_set({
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
            })
            .catch((error) =>
              alert("createUserSettings error" + JSON.stringify(error))
            );
        } else {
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
    setAppleLoading(false);
  };
  const appleLogin = async () => {
    try {
      setLoading(true);
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      if (credential?.email == null) {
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
      if (response) {
        analytics.track("create alias", {
          distinct_id: response?.socialSignon?.result?.apitoken?.userId,
        });
        Segment?.cio?.track(response?.socialSignon?.result?.apitoken?.userId, {
          name: "create alias",
          data: {
            "Distinct ID": response?.socialSignon?.result?.apitoken?.userId,
          },
        });
        analytics.track("onboarding - account creation", {
          distinct_id: response?.socialSignon?.result?.apitoken?.userId,
        });
        Segment?.cio?.track(response?.socialSignon?.result?.apitoken?.userId, {
          name: "onboarding - account creation",
        });
        Segment?.cio?.track(response?.socialSignon?.result?.apitoken?.userId, {
          name: "onboarding - create account",
          data: {
            email: userEmail || "",
            "first name": firstName,
            "last name": lastName,
            "user Id": response?.socialSignon?.result?.apitoken?.userId,
            date: new Date().toDateString(),
          },
        });
        const localStoreLanguage = await AsyncStorage.getItem("Language");
        if (localStoreLanguage) {
          Segment?.cio?.identify(
            response?.socialSignon?.result?.apitoken?.userId,
            {
              "Selected language": localStoreLanguage,
              email: userEmail || "",
            }
          );
        }
        sendEmail({ variables: { email: userEmail } });
      }
      if (ParamsList?.orgId) {
        createMembership({
          variables: {
            actorId: response?.socialSignon?.result?.apitoken?.userId,
            entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
          },
          refetchQueries: [GET_ORGANIZATION],
        }).then((res) => {
          if (res?.data?.createMembership?.membership?.entity?.displayName) {
            analytics.people_union({
              $org_memberships:
                res?.data?.createMembership?.membership?.entity?.displayName,
            });
          }
        });
      }
      signUpSuccess(response, userEmail, firstName, lastName);
    })();
  };

  const facebookLogin = async () => {};

  const googleLogin = async () => {
    setGoogleLoading(true);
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
        {/* <ButtonSocialLogin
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
        /> */}
        {/* {googleLoading ? 
              <CustomeLoadingButton indicatorColor={Colors.primaryGround900} containerStyle={styles.buttonSocialLoginStyleSignUp} />:
        <ButtonSocialLogin
          style={styles.buttonSocialLoginStyleSignUp}
          type="primary"
          SocialSvg={GoogleSvg}
          labelStyle={styles.buttonTextSocial}
          label={LanguageTranslation("SIGN_UP_CONTINUE_GOOGLE", language)}
          onPress={googleLogin}
          disabled={false}
        />}
        {faceBookLoading ? 
              <CustomeLoadingButton indicatorColor={Colors.primaryGround900} containerStyle={styles.buttonSocialLoginStyleSignUp} />:
        <ButtonSocialLogin
              style={styles.buttonSocialLoginStyleSignUp}
              type='primary'
              SocialSvg={FacebookSvg}
              labelStyle={styles.buttonTextSocial}
              label={LanguageTranslation('SIGN_UP_CONTINUE_FACEBOOK', language)}
              onPress={facebookLogin}
              disabled={false}
            />}
        {Platform.OS === "ios" ? (
          <>
          {loading ? 
              <CustomeLoadingButton indicatorColor={Colors.primaryGround900} containerStyle={{
                marginTop: 20,
                marginHorizontal: 25,
                padding: 24,
                backgroundColor: Colors.white,
              }} />:
              <AppleAuthentication.AppleAuthenticationButton
            buttonType={
              AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN
            }
            buttonStyle={
              AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
            }
            cornerRadius={20}
            style={{
              marginTop: 20,
              marginHorizontal: 25,
              padding: 24,
              backgroundColor: Colors.white,
            }}
            onPress={appleLogin}
          />}
          </>
        ) :
         // <ButtonSocialLogin
        //   style={styles.buttonSocialLoginStyleSignUp}
        //   type='primary'
        //   SocialSvg={AppleSvg}
        //   labelStyle={styles.buttonTextSocial}
        //   label={LanguageTranslation('SIGN_UP_CONTINUE_APPLE', language)}
        //   onPress={appleLogin}
        //   disabled={false}
        // />
        null} */}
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
          <View>
            <ButtonSocialLogin
              style={styles.buttonSocialLoginStyleSignUp}
              type="primary"
              SocialSvg={AppleSvg}
              labelStyle={styles.buttonTextSocial}
              label={LanguageTranslation("SIGN_UP_CONTINUE_APPLE", language)}
              onPress={appleLogin}
              disabled={false}
            />
          </View>
        )}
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
