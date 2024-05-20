import { SafeAreaView } from "react-native";
import EmailAuthentication from "./components/EmailAuthentication";

const EmailAuthenticationScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <EmailAuthentication
        appleLoginText="Continue with Apple"
        emailInputPlaceholder="Email"
        facebookLoginText="Continue with Facebook"
        forgotYourPasswordText="Forgot your password?"
        getStartedText="Get Started"
        googleLoginText="Continue with Google"
        onGetStartedPress={() => {}}
        onSelectAppleLogin={() => {}}
        onSelectFacebookLogin={() => {}}
        onSelectGoogleLogin={() => {}}
        passwordInputPlaceholder="Password"
        subTitleText="Please log in to your account"
        titleText="Welcome"
        onBackPress={() => {}}
      />
    </SafeAreaView>
  );
};

export default EmailAuthenticationScreen;
