import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import { useUserSettings } from "context/UserProvider";
import {
  GET_USER_LOCATION,
  CURRENT_USER_DISPLAY_NAME,
  LOGIN,
  IS_LOGGED_IN,
  LoginResponse,
  SOCIAL_LOGIN,
  USER_ID,
  SOCIAL_LOGIN_NEW,
} from "modules/Auth";
import { GET_USER_JOINED_AND_COMPOST_TRACK } from "modules/Program";
import { useEffect, useState } from "react";
import { storageService } from "services/storage";
import { useSetRecoilState } from "recoil";
import { LoggedInUserEmail, LoggedInUserId } from "services/state";
import AsyncStorage from "@react-native-async-storage/async-storage";

const useAuthentication = () => {
  const { syncTimezone } = useUserSettings();
  const client = useApolloClient();
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [socialLoginPlatform, setSocialLoginPlatform] = useState("");
  const [socialPlatformData, setSocialPlatformData] = useState<any>(null);
  const [socialLoginResponse, setSocialLoginResponse] = useState<any>(null);

  const setUserIdRecoil = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);

  const [
    socialRegisterNew,
    { data: socialLoginNewResponse, error: socialLoginError },
  ]: any = useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);
  const [socialLogin, { data: socialLoginResponse }] =
    useMutation<LoginResponse>(SOCIAL_LOGIN);

  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [getUserDisplayName, { data: userData }] = useLazyQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [login, { data: loginResponse }] = useMutation<LoginResponse>(LOGIN);

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

  const callLoginMutaion = () => {
    if (socialLoginPlatform === "Google") {
      socialLogin({
        variables: {
          email: socialPlatformData?.email || "",
          socialType: "GOOGLE",
          socialid: socialPlatformData?.id,
        },
      });
    } else {
      socialLogin({
        variables: {
          email: socialPlatformData?.email || email,
          socialType: "FACEBOOK",
          socialid: socialPlatformData?.userID || socialPlatformData?.id,
        },
      });
    }
  };

  const handleSocialLoginResponse = async (
    accessToken: string,
    userId: string,
    email: string
  ) => {
    if (socialLoginResponse) {
      getCompostTrack(userId);
    }

    await storageService.setAccessToken(accessToken);
    await storageService.setUserId(userId);
    await storageService.setUserEmail(email);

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
  };

  const getCompostTrack = (userId: any) => {
    getCompostAndJoinedTrack({
      variables: {
        userId: userId,
        datatag: ["compost-mvp"],
      },
    });
  };

  useEffect(() => {
    if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_GOOGLE"
    ) {
      alert("You already registered with this email address on Google");
    } else if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_FACEBOOK"
    ) {
      alert("You already registered with this email address on Facebook");
    } else if (
      socialLoginError?.toString() ===
      "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_APPLE"
    ) {
      alert("You already registered with this email address on Apple");
    } else if (
      socialLoginError?.toString() === "Error: SOCIALID_EXISTS_DIFF_EMAIL"
    ) {
      alert("You already registered with this email on other platform");
    } else if (socialLoginError?.toString() === "Error: ACCOUNT_EXISTS") {
      callLoginMutaion();
    }
  }, [socialLoginError]);

  useEffect(() => {
    console.log(socialRegisterNew);
    if (
      socialRegisterNew &&
      !socialRegisterNew?.socialSignon?.result?.isNewUser
    ) {
      if (!socialRegisterNew?.loginSocial?.apiToken && socialRegisterNew) {
        alert("Error Invalid email or password");
        return;
      } else if (!socialRegisterNew?.socialSignon?.result?.apitoken) {
        alert("Error Invalid email or password");
        return;
      }
      const { userId, accessToken } =
        socialRegisterNew?.login?.apiToken ||
        socialRegisterNew?.loginSocial?.apiToken ||
        socialRegisterNew?.socialSignon?.result?.apitoken;

      handleSocialLoginResponse(accessToken, userId, email);
    }
  }, [socialRegisterNew]);

  const handleSocialLogin = async (
    email: string,
    type: string,
    socialId: string
  ) => {
    const response = await socialRegisterNew({
      variables: {
        email: email,
        socialType: type,
        socialid: socialId,
      },
    });

    setSocialLoginPlatform(response);

    setAsyncIds(response);
  };

  const handleEmailLogin = async (email: string, password: string) => {
    const loginResponse = await login({ variables: { email, password } });

    if (loginResponse) {
      const { userId, accessToken } =
        loginResponse?.data?.login?.apiToken ||
        loginResponse?.data?.socialSignon?.result?.apitoken;
      await storageService.setAccessToken(accessToken);
      await storageService.setUserId(userId);
      await storageService.setUserEmail(email);

      syncTimezone();

      if (email?.toLowerCase() === "joris+1001@dashboard.earth") {
        await AsyncStorage.setItem("USER_INFO", "defaultUser");
      }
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
      setUserIdRecoil(userId);
      setUserId(userId);
      setUserEmail(email);
      await getUserDisplayName();
      await getUserLocation({ variables: { userId } });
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

  return {
    socialLoginResponse,
    handleEmailLogin,
    handleSocialLogin,
  };
};

export default useAuthentication;
