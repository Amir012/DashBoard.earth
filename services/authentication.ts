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
