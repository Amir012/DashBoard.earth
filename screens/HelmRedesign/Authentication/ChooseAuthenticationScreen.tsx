import { SafeAreaView } from "react-native";
import ChooseAuthentication from "./components/ChooseAuthentication";
import { useNavigation } from "@react-navigation/native";
import {
  facebookLogin,
  googleSignIn,
  appleSignIn,
} from "../../../services/authentication";
import { useEffect, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import { GET_USER_ADDRESS, LoginResponse, SOCIAL_LOGIN_NEW } from "modules/Auth";
import { GET_USER_EMAIL, GET_USER_JOINED_AND_COMPOST_TRACK } from "modules/Program";
import { storageService } from "services/storage";
import { useSetRecoilState } from "recoil";
import {
  LoggedInUserEmail,
  LoggedInUserId,
  compostTrackData,
} from "services/state";
import { useUserSettings } from "context/UserProvider";
import useAuthentication from "hooks/useAuthentication";
import { termsURI } from "services/links";

const ChooseAuthenticationScreen = () => {
  const { handleSocialLogin, socialLoginResponse } = useAuthentication();
  const navigation = useNavigation<any>();
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );
  const [userAddress, { data: userAddressData }] = useLazyQuery(
    GET_USER_ADDRESS,
    {
      fetchPolicy: "network-only",
    }
  );
  const [getUserEmail, { data: userEmailResponse }] = useLazyQuery(
    GET_USER_EMAIL,
    {
      fetchPolicy: "no-cache",
    }
  );



  const onSelectAppleLogin = async () => {
    const credential = await appleSignIn();

    console.log(credential);
    handleSocialLogin(credential?.user.email || "", "APPLE", credential?.user);
  };

  const onSelectEmailLogin = () => {
    navigation.navigate("EmailAuthentication");
  };

  const onSelectFacebookLogin = async () => {
    const response = await facebookLogin();
    console.log(response);

    handleSocialLogin(response?.user?.email || "", "FACEBOOK", response?.user);
  };

  const onSelectGoogleLogin = async () => {
    const response = await googleSignIn();
    console.log(response);

    handleSocialLogin(response?.user?.email || "", "GOOGLE", response?.user);
  };

  useEffect(() => {
    (async () => {
      if (socialLoginResponse) {
        let userID =
          socialLoginResponse?.socialSignon?.result?.apitoken?.userId ||
          socialLoginResponse?.registerSocial?.apiToken?.userId;
        if (socialLoginResponse) {
          getCompostTrack(userID);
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
  }, [socialLoginResponse]);

  const getCompostTrack = (userId: any) => {
    getCompostAndJoinedTrack({
      variables: {
        userId: userId,
        datatag: ["compost-mvp"],
      },
    });
  };

  const handleCompostTrack = async () => {
    if (compostTrack?.tracks?.nodes?.length > 0) {
      setCompostTrackData(compostTrack);
      await storageService.setCompostMVP("true");

      navigation.replace("TrackingRoot", {
        screen: "Track",
      });
    }
  };

  const onSignInLinkPress = () => {
    navigation.navigate("EmailAuthentication");
  };

  const onTermsLinkPress = () => {
    navigation.navigate("WebView", {
      uri: termsURI,
    });
  };

  useEffect(() => {
    if (compostTrack) {
      handleCompostTrack();
    }
  }, [compostTrack]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ChooseAuthentication
        appleLoginText="Continue with Apple"
        emailLoginText="Continue with Email"
        facebookLoginText="Continue with Facebook"
        googleLoginText="Continue with Google"
        haveAccountText="Have an account?"
        signInLinkText="Sign In"
        termsLinkText="Terms of Service"
        termsText="By continuing, you choose to accept our"
        titleText="Create an account to save your tickets!"
        onSelectAppleLogin={onSelectAppleLogin}
        onSelectEmailLogin={onSelectEmailLogin}
        onSelectFacebookLogin={onSelectFacebookLogin}
        onSelectGoogleLogin={onSelectGoogleLogin}
        onSignInLinkPress={onSignInLinkPress}
        onTermsLinkPress={onTermsLinkPress}
      />
    </SafeAreaView>
  );
};

export default ChooseAuthenticationScreen;
