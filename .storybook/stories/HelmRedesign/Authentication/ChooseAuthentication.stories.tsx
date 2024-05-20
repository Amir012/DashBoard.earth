import React from "react";
import ChooseAuthentication from "../../../../screens/HelmRedesign/Authentication/components/ChooseAuthentication";

export default {
  title: "HelmRedesign/Authentication",
};

export const ChooseAuthenticationStory = {
  name: "Choose Authentication",
  render: () => (
    <ChooseAuthentication
      appleLoginText="Continue with Apple"
      onSelectAppleLogin={() => {}}
      googleLoginText="Continue with Google"
      onSelectGoogleLogin={() => {}}
      facebookLoginText="Continue with Facebook"
      onSelectFacebookLogin={() => {}}
      emailLoginText="Continue with Email"
      onSelectEmailLogin={() => {}}
      haveAccountText="Already have an account?"
      signInLinkText="Sign In"
      termsText="By signing up, you agree to our"
      termsLinkText="Terms of Service"
      titleText="Create an account to get started."
      onSignInLinkPress={() => {}}
      onTermsLinkPress={() => {}}
    />
  ),
};
