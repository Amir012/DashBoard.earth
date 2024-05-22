import React from "react";
import EmailAuthentication from "../../../../screens/HelmRedesign/Authentication/components/EmailAuthentication";

export default {
  title: "HelmRedesign/Authentication",
};

export const EmailAuthenticationStory = {
  name: "Email Authentication",
  render: () => (
    <EmailAuthentication
      appleLoginText="Continue with Apple"
      onSelectAppleLogin={() => {}}
      googleLoginText="Continue with Google"
      onSelectGoogleLogin={() => {}}
      facebookLoginText="Continue with Facebook"
      onSelectFacebookLogin={() => {}}
      forgotYourPasswordText="Forgot your password?"
      getStartedText="Get Started"
      onGetStartedPress={() => {}}
      subTitleText="Please log in to your account"
      titleText="Welcome"
      emailInputPlaceholder="Email"
      passwordInputPlaceholder="Password"
    />
  ),
};
