import { SafeAreaView } from "react-native";
import ChooseAuthentication from "./components/ChooseAuthentication";
import { useNavigation } from "@react-navigation/native";

const ChooseAuthenticationScreen = () => {
  const navigation = useNavigation<any>();

  const onSelectAppleLogin = () => {
    navigation.navigate("EmailSignup");
  };

  const onSelectEmailLogin = () => {
    navigation.navigate("EmailAuthentication");
  };

  const onSelectFacebookLogin = () => {
  };

  const onSelectGoogleLogin = () => {
  };

  const onSignInLinkPress = () => {
  };

  const onTermsLinkPress = () => {
  };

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
