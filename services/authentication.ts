import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { AccessToken, LoginManager, Profile } from "react-native-fbsdk-next";
import * as AppleAuthentication from "expo-apple-authentication";
import { Platform } from "react-native";
import Config from "react-native-config";

export type AuthResponse = Partial<{
  user: any;
  error?: {
    message: string;
    code: string;
  };
}>;

export type LoginData = {
  email: string;
  password: string;
};

console.log("auth", Config.GOOGLE_CLIENT_ID);
GoogleSignin.configure({
  webClientId: Config.GOOGLE_CLIENT_ID,
});

// appleCredential {"authorizationCode": "c573e35293d9d422ca09b5419a92342c9.0.sryyt._9wqWog-A5JiPe9kxcISTw", "email": "korzun.yury@gmail.com", "fullName": {"familyName": "Korzn", "givenName": "Yury", "middleName": null, "namePrefix": null, "nameSuffix": null, "nickname": null}, "identityToken": "eyJraWQiOiJsVkhkT3g4bHRSIiwiYWxnIjoiUlMyNTYifQ.eyJpc3MiOiJodHRwczovL2FwcGxlaWQuYXBwbGUuY29tIiwiYXVkIjoiY29tLmRiZS5kYXNoYm9hcmRlYXJ0aC5zdGFnZSIsImV4cCI6MTcxNjMyNjU5NiwiaWF0IjoxNzE2MjQwMTk2LCJzdWIiOiIwMDE4ODMuMmVjOGExY2RhYzJlNGQwZjlkNjhhYzQ0ZWEzMmY1NTEuMjEyMyIsImNfaGFzaCI6Ijc1RkdKZWZGY0VCZmlhbXZLWWt0LWciLCJlbWFpbCI6Imtvcnp1bi55dXJ5QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJhdXRoX3RpbWUiOjE3MTYyNDAxOTYsIm5vbmNlX3N1cHBvcnRlZCI6dHJ1ZSwicmVhbF91c2VyX3N0YXR1cyI6Mn0.hSFa0Bt-jViRwzgREgDHszhBKnD04_3TuTjnf9S8tKLRqA59s9oesB_Z1rMkUtCd6e8soTJDoy4iggCHsDMOdFiN6vNJM5A3h6heFUPE6u1l9Krif8dmvy10a6HQQV538s05bBHrQ9t6oJ3fkJEaQzN6WvkUIxWLw5858f423wCQGX3Z60d5CSAM9yhlLLYBvwxwgxybLWWGLVFKedpu4HzenGAFJqrseoHqv6oRaC4VJd5Mf2XbrSrKHQSK7ojB0BtJV9ofjTwAed9zuTzlb5lRVO1RUEi0wimLU1AHKJXqBFu_SUGPbUVxSDkd8ov6WSPhNGAQAJOdW21lqyHypA", "realUserStatus": 2, "state": null, "user": "001883.2ec8a1cdac2e4d0f9d68ac44ea32f551.2123"}
//  LOG  credential {"providerId": "apple.com", "secret": undefined, "token": "eyJraWQiOiJsVkhkT3g4bHRSIiwiYWxnIjoiUlMyNTYifQ.eyJpc3MiOiJodHRwczovL2FwcGxlaWQuYXBwbGUuY29tIiwiYXVkIjoiY29tLmRiZS5kYXNoYm9hcmRlYXJ0aC5zdGFnZSIsImV4cCI6MTcxNjMyNjU5NiwiaWF0IjoxNzE2MjQwMTk2LCJzdWIiOiIwMDE4ODMuMmVjOGExY2RhYzJlNGQwZjlkNjhhYzQ0ZWEzMmY1NTEuMjEyMyIsImNfaGFzaCI6Ijc1RkdKZWZGY0VCZmlhbXZLWWt0LWciLCJlbWFpbCI6Imtvcnp1bi55dXJ5QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJhdXRoX3RpbWUiOjE3MTYyNDAxOTYsIm5vbmNlX3N1cHBvcnRlZCI6dHJ1ZSwicmVhbF91c2VyX3N0YXR1cyI6Mn0.hSFa0Bt-jViRwzgREgDHszhBKnD04_3TuTjnf9S8tKLRqA59s9oesB_Z1rMkUtCd6e8soTJDoy4iggCHsDMOdFiN6vNJM5A3h6heFUPE6u1l9Krif8dmvy10a6HQQV538s05bBHrQ9t6oJ3fkJEaQzN6WvkUIxWLw5858f423wCQGX3Z60d5CSAM9yhlLLYBvwxwgxybLWWGLVFKedpu4HzenGAFJqrseoHqv6oRaC4VJd5Mf2XbrSrKHQSK7ojB0BtJV9ofjTwAed9zuTzlb5lRVO1RUEi0wimLU1AHKJXqBFu_SUGPbUVxSDkd8ov6WSPhNGAQAJOdW21lqyHypA"}

//  credential {"providerId": "google.com", "secret": undefined, "token": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjMyM2IyMTRhZTY5NzVhMGYwMzRlYTc3MzU0ZGMwYzI1ZDAzNjQyZGMiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhenAiOiI4NTY1NjkxNTEwNjUtZnJwMmlyNGkyY3B0M3E3aWJjcnRwMnAzaG41MjBocnEuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJhdWQiOiI4NTY1NjkxNTEwNjUtaXIzaDM5dTNnNGJuNjZ2azZvcGdpOWgzczI4YjdmYmkuYXBwcy5nb29nbGV1c2VyY29udGVudC5jb20iLCJzdWIiOiIxMTQxNjU1MDAzNTEzMTU2NDYyNTgiLCJlbWFpbCI6InBhcmFub2Vra0BnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiYXRfaGFzaCI6Im1zY21ua1hvQXJKU0RQMU9OY2RtdVEiLCJub25jZSI6InQtbnFTeTlFd1RXcUdVclJBWDlNZ1dVam9wa3NCYmhFM1FTd0hoX0FWSmciLCJuYW1lIjoiWXVyeSBLb3J6dW4iLCJwaWN0dXJlIjoiaHR0cHM6Ly9saDMuZ29vZ2xldXNlcmNvbnRlbnQuY29tL2EvQUNnOG9jS0JoWWF1Vm83SFBZWjVwRFcySm55TW0xYjhaWk9TMTdBX2NDOEtDTk0zWFFBYmlfeHM9czk2LWMiLCJnaXZlbl9uYW1lIjoiWXVyeSIsImZhbWlseV9uYW1lIjoiS29yenVuIiwiaWF0IjoxNzE2MjQ0NTM5LCJleHAiOjE3MTYyNDgxMzl9.cSZZPRTVFQJZjRzfHEpz24VdbqxaVlcHAMd8GEky-bgX6X693iyFLgB0Zk9Cmrln5_R9WQJEYlLLLEv0bZnMGdIiodrAuMYrOVScfbzaUPtTifyfIEDs3zDvH245yScMxJhTaoM7UOSQlAACXRth4Oj8hf61cBbt2G24Uzzof5inAoBXEks5hoyOFldCSdBvkCdE4trypUtVC7FkVOczvRnQ-EtuGiJCV2SiD3v_gex6ymhAzq46vAefDedX6FTn7Q_xavf-6ht-ym8vf5h-v200ZTS70yqi_aP027Ea3jUHIT5wvsGjklovuJTnOQ6cx41ZZCpdILCJK-vxcuzTqg"}
//  {"error": undefined, "user": {"displayName": "Yury Korzun", "email": "paranoekk@gmail.com", "emailVerified": true, "isAnonymous": false, "metadata": [Object], "multiFactor": [Object], "phoneNumber": null, "photoURL": "https://lh3.googleusercontent.com/a/ACg8ocKBhYauVo7HPYZ5pDW2JnyMm1b8ZZOS17A_cC8KCNM3XQAbi_xs=s96-c", "providerData": [Array], "providerId": "firebase", "refreshToken": "AMf-vBzwfj26OfCzt-orEmOBfngsqkWmNR-4y1nk-1oCcsnWpzVKRmeXCAZI-4rF5jQo7r7g45-RJoaKDRzMyDVR8iowvpQtPmkB6ECAJH5q-TaX_KCBsn4aduCBvmcrGB937wHZ7jURYRtVK6LTHZ5E-I20LlawIL_SltOghnu2pM6YJywVBYr26EGPlpqKEnaNiS0yFWr4CyAXaoiVetyZRJ84uJk_SI6t_H6Gfxcw4wcvK9E9xbYhvccF_75TsijIrfuj1XPk9KazVrL92SlxIaGAFV5qYcdELLf5-dzjAQ138W5Vrcsz-c3BLlCy-_gyasWcNE6wdblvIB1QjMgKHN62r2FH8C3BpYAQ8_T40CfDTfisX8aaVyf898TkPpa38H6as2x2q-I5xmLoZzo33KZwAIEeBOCVPk9hQ4YvFhih2NZWDRTxQONnflu9pZQhHMs_IoEP", "tenantId": null, "uid": "IyAU2WQXzugn8TC3wlEkODwcuBQ2"}}

const googleSignIn = async (): Promise<AuthResponse> => {
  try {
    await GoogleSignin.hasPlayServices();
    let userInfo = await GoogleSignin.signIn();
    console.log("userInfo", userInfo);
    
    return {
      user: {
        id: userInfo?.user?.id,
        firstName: userInfo?.user?.givenName,
        lastName: userInfo?.user?.familyName,
        email: userInfo?.user?.email,
      },
      error: undefined,
    };
  } catch (error: any) {
    let errorMessage = "Something went wrong!";
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      return {};
    } else if (error.code === statusCodes.IN_PROGRESS) {
      errorMessage = "Signin in progress";
      // operation (f.e. sign in) is in progress already
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      errorMessage = "Play service is not available";
      // play services not available or outdated
    } else {
      errorMessage = error.message;
    }
    return {
      user: undefined,
      error: {
        message: errorMessage,
        code: error.code,
      },
    };
  }
};

const emailPasswordLogin = async ({
  email,
  password,
}: LoginData): Promise<AuthResponse> => {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(
      email,
      password
    );
    console.log("userCredential", userCredential);

    return {
      user: userCredential.user,
      error: undefined,
    };
  } catch (error: any) {
    let errorMessage = "Something went wrong!";

    if (error.code === "auth/email-already-in-use") {
      errorMessage = "That email address is already in use!";
    } else if (error.code === "auth/wrong-password") {
      errorMessage = "Wrong email or password!";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "That email address is invalid!";
    }

    return {
      user: undefined,
      error: {
        message: errorMessage,
        code: error.code,
      },
    };
  }
};

const emailPasswordRegister = async ({
  email,
  password,
}: LoginData): Promise<AuthResponse> => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(
      email,
      password
    );
    console.log("userCredential", userCredential);

    return {
      user: userCredential.user,
      error: undefined,
    };
  } catch (error: any) {
    let errorMessage = "Something went wrong!";

    if (error.code === "auth/email-already-in-use") {
      errorMessage = "That email address is already in use!";
    } else if (error.code === "auth/wrong-password") {
      errorMessage = "Wrong email or password!";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "That email address is invalid!";
    }

    return {
      user: undefined,
      error: {
        message: errorMessage,
        code: error.code,
      },
    };
  }
};

const facebookLogin = async (): Promise<AuthResponse> => {
  try {
    LoginManager.logOut();
    if (Platform.OS === "android") {
      LoginManager.setLoginBehavior("web_only");
    }
    const result = await LoginManager.logInWithPermissions([
      "public_profile",
      "email",
    ]);
    if (result.isCancelled) {
      return {};
    }
  } catch (e) {
    console.log("Error", e);
  }

  const data = await AccessToken.getCurrentAccessToken();

  if (!data) {
    throw new Error("Something went wrong obtaining access token");
  }

  try {
    let facebookUser: any;
    if (Platform.OS === "android") {
      let token = await AccessToken.getCurrentAccessToken();
      const response = await fetch(
        "https://graph.facebook.com/me?fields=id,email,name,first_name,last_name,friends&access_token=" +
          token?.accessToken
      );
      const JSON = await response.json();
      facebookUser = JSON;
      console.log("facebookUser", facebookUser);
    } else {
      facebookUser = await Profile.getCurrentProfile();
      console.log("facebookUser", facebookUser);
    }
    return { user: facebookUser, error: undefined };
  } catch (error: any) {
    let errorMessage = error.message;
    if (error.code === "auth/account-exists-with-different-credential") {
      errorMessage = "That email address with Facebook is already in use!";
    }
    return {
      user: undefined,
      error: { message: errorMessage, code: error.code },
    };
  }
};

const appleSignInResponse = (data: any) => {
  let params: any = {
    token: data.user,
  };
  if (data?.fullName?.givenName) {
    params.name = `${data.fullName.givenName}`;
    if (data.fullName.familyName) {
      params.name = `${params.name} ${data.fullName.familyName}`;
    }
    params.email = data.email;
  }
  return params;
};

const appleSignIn = async () => {
  try {
    const appleCredential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      ],
    });
    console.log("appleCredential", appleCredential);

    const credential = auth.AppleAuthProvider.credential(
      appleCredential.identityToken
    );
    console.log("credential", credential);

    return { user: credential?.user, error: undefined };
  } catch (error: any) {
    console.log("appleSignIn", error);
    return {
      user: undefined,
      error: {
        message: error.message,
        code: error.code,
      },
    };
  }
};

const firebaseLogout = async () => {
  try {
    await auth().signOut();
  } catch (error) {
    console.log("Error", error);
  }
};

const appleLogout = async () => {
  try {
    await AppleAuthentication.signOutAsync();
  } catch (error) {
    console.log("Error", error);
  }
};

const facebookLogout = async () => {
  try {
    await LoginManager.logOut();
  } catch (error) {
    console.log("Error", error);
  }
};

export {
  googleSignIn,
  facebookLogin,
  emailPasswordLogin,
  emailPasswordRegister,
  appleSignIn,
  firebaseLogout,
  appleLogout,
  facebookLogout,
};
